import { z } from 'zod';
import { registrationSchema, loginSchema, idSchema } from '../schemas';
import type { LoginValues, RegistrationValues, Role, User } from '../types';
import { db } from './db';
import { DomainError } from './errors';
import { STORAGE_KEYS, storage } from './storage';

/*
 * DEMO ONLY. There is no server: passwords are validated for format, then discarded.
 * Signing in checks only that the email exists in this browser.
 */

const sessionSchema = z.object({ userId: idSchema('user') });
const now = () => new Date().toISOString();

function startSession(user: User): User {
  storage.write(STORAGE_KEYS.session, { userId: user.id });
  return user;
}

function currentUser(): User | null {
  const session = sessionSchema.safeParse(storage.readJson(STORAGE_KEYS.session));
  if (!session.success) return null;
  return db.users.getById(session.data.userId) ?? null;
}

function requireUser(): User {
  const user = currentUser();
  if (!user) throw new DomainError('forbidden');
  return user;
}

export const authService = {
  currentUser,
  requireUser,

  signInAs(userId: string): User {
    const user = db.users.getById(userId);
    if (!user) throw new DomainError('accountNotFound');
    return startSession(user);
  },

  login(values: LoginValues): User {
    const { email } = loginSchema.parse(values);
    const user = db.users.list().find((item) => item.email === email);
    if (!user) throw new DomainError('accountNotFound');
    return startSession(user);
  },

  register(values: RegistrationValues, language: User['language']): User {
    const data = registrationSchema.parse(values);
    if (db.users.list().some((item) => item.email === data.email)) {
      throw new DomainError('emailTaken');
    }
    const user = db.users.create({
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      avatarUrl: data.avatarUrl,
      roles: data.roles,
      activeRole: data.roles[0] ?? 'parent',
      language,
      privacy: { showPhone: false, showEmail: false, showProfileInCatalog: true },
      notificationPreferences: { applications: true, reviews: true, community: true, activities: true },
      createdAt: now(),
      updatedAt: now(),
    });
    db.notifications.create({ userId: user.id, type: 'welcome', read: false, createdAt: now() });
    return startSession(user);
  },

  logout(): void {
    storage.remove(STORAGE_KEYS.session);
  },

  setActiveRole(role: Role): User {
    const user = requireUser();
    if (!user.roles.includes(role)) throw new DomainError('wrongRole');
    return db.users.update(user.id, { activeRole: role, updatedAt: now() });
  },

  /** Adds a role without touching the data of the existing one. */
  addRole(role: Role): User {
    const user = requireUser();
    if (user.roles.includes(role)) return user;
    return db.users.update(user.id, { roles: [...user.roles, role], updatedAt: now() });
  },

  /** Removes own data. Applications and reviews remain as history for the other side. */
  deleteAccount(): void {
    const { id } = requireUser();
    db.applications.replaceAll(
      db.applications.list().map((item) => {
        if (item.status !== 'pending' || (item.senderId !== id && item.receiverId !== id)) return item;
        const status = item.senderId === id ? ('withdrawn' as const) : ('rejected' as const);
        return { ...item, status, updatedAt: now() };
      }),
    );
    const specialistIds = db.specialistProfiles.list().filter((p) => p.userId === id).map((p) => p.id);
    const requestIds = db.requests.list().filter((r) => r.ownerId === id).map((r) => r.id);
    const goneTargets = new Set([...specialistIds, ...requestIds]);
    db.favorites.replaceAll(db.favorites.list().filter((f) => f.userId !== id && !goneTargets.has(f.targetId)));
    db.parentProfiles.replaceAll(db.parentProfiles.list().filter((p) => p.userId !== id));
    db.specialistProfiles.replaceAll(db.specialistProfiles.list().filter((p) => p.userId !== id));
    db.services.replaceAll(db.services.list().filter((s) => s.ownerId !== id));
    db.requests.replaceAll(db.requests.list().filter((r) => r.ownerId !== id));
    db.notifications.replaceAll(db.notifications.list().filter((n) => n.userId !== id));
    db.activityRegistrations.replaceAll(db.activityRegistrations.list().filter((r) => r.userId !== id));
    db.users.remove(id);
    storage.remove(STORAGE_KEYS.session);
  },
};
