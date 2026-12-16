import { applicationFormSchema, reviewFormSchema } from '../schemas';
import type {
  Application,
  ApplicationFormValues,
  ContactMethod,
  FavoriteTarget,
  NotificationType,
  PublicationType,
  Review,
  ReviewFormValues,
  User,
} from '../types';
import { authService } from './auth';
import { db } from './db';
import { DomainError } from './errors';

/* Cross-entity business rules. Never write these collections directly from UI code. */

const now = () => new Date().toISOString();

function notify(userId: string, type: NotificationType, href: string): void {
  const user = db.users.getById(userId);
  if (!user) return;
  const group = type === 'reviewReceived' ? 'reviews' : 'applications';
  if (!user.notificationPreferences[group]) return;
  db.notifications.create({ userId, type, href, read: false, createdAt: now() });
}

function findApplication(id: string): Application {
  const application = db.applications.getById(id);
  if (!application) throw new DomainError('notFound');
  return application;
}

function transition(id: string, actor: 'senderId' | 'receiverId', patch: Partial<Application>): Application {
  const user = authService.requireUser();
  const application = findApplication(id);
  if (application[actor] !== user.id) throw new DomainError('forbidden');
  if (application.status !== 'pending') throw new DomainError('invalidStatus');
  return db.applications.update(id, { ...patch, updatedAt: now() });
}

export const applicationService = {
  /** "request": a specialist applies. "service": a parent sends an offer. */
  create(publicationType: PublicationType, publicationId: string, values: ApplicationFormValues): Application {
    const user = authService.requireUser();
    const data = applicationFormSchema.parse(values);
    const publication =
      publicationType === 'request' ? db.requests.getById(publicationId) : db.services.getById(publicationId);
    if (!publication) throw new DomainError('notFound');
    if (publication.ownerId === user.id) throw new DomainError('ownPublication');
    if (publication.status !== 'active') throw new DomainError('publicationInactive');
    if (!user.roles.includes(publicationType === 'request' ? 'specialist' : 'parent')) {
      throw new DomainError('wrongRole');
    }
    if (db.applications.list().some((a) => a.senderId === user.id && a.publicationId === publicationId)) {
      throw new DomainError('duplicateApplication');
    }
    const application = db.applications.create({
      ...data,
      senderId: user.id,
      receiverId: publication.ownerId,
      publicationId,
      publicationType,
      publicationTitle: publication.title,
      receiverSharedContacts: [],
      status: 'pending',
      collaboration: null,
      createdAt: now(),
      updatedAt: now(),
    });
    notify(publication.ownerId, 'applicationReceived', '/dashboard/received');
    return application;
  },

  accept(id: string, sharedContacts: ContactMethod[]): Application {
    const result = transition(id, 'receiverId', {
      status: 'accepted',
      receiverSharedContacts: sharedContacts,
      collaboration: { status: 'in-progress' },
    });
    notify(result.senderId, 'applicationAccepted', `/dashboard/applications/${id}`);
    return result;
  },

  reject(id: string): Application {
    const result = transition(id, 'receiverId', { status: 'rejected' });
    notify(result.senderId, 'applicationRejected', `/dashboard/applications/${id}`);
    return result;
  },

  withdraw(id: string): Application {
    const result = transition(id, 'senderId', { status: 'withdrawn' });
    notify(result.receiverId, 'applicationWithdrawn', `/dashboard/applications/${id}`);
    return result;
  },

  /** Only the parent side of an accepted collaboration may mark it completed. */
  complete(id: string): Application {
    const user = authService.requireUser();
    const application = findApplication(id);
    if (parentSide(application) !== user.id) throw new DomainError('forbidden');
    if (application.status !== 'accepted' || application.collaboration?.status !== 'in-progress') {
      throw new DomainError('invalidStatus');
    }
    const result = db.applications.update(id, {
      collaboration: { status: 'completed', completedAt: now() },
      updatedAt: now(),
    });
    notify(specialistSide(application), 'collaborationCompleted', `/dashboard/applications/${id}`);
    return result;
  },

  /** What `viewerId` may see of the other participant. Empty unless accepted and consented. */
  visibleContacts(application: Application, viewerId: string): { phone?: string; email?: string } {
    if (application.status !== 'accepted') return {};
    const isSender = application.senderId === viewerId;
    if (!isSender && application.receiverId !== viewerId) return {};
    const other: User | undefined = db.users.getById(isSender ? application.receiverId : application.senderId);
    const allowed = isSender ? application.receiverSharedContacts : application.sharedContacts;
    return {
      phone: other && allowed.includes('phone') ? other.phone : undefined,
      email: other && allowed.includes('email') ? other.email : undefined,
    };
  },
};

const parentSide = (a: Application) => (a.publicationType === 'request' ? a.receiverId : a.senderId);
const specialistSide = (a: Application) => (a.publicationType === 'request' ? a.senderId : a.receiverId);

function ownReview(id: string): Review {
  const user = authService.requireUser();
  const review = db.reviews.getById(id);
  if (!review) throw new DomainError('notFound');
  if (review.authorId !== user.id) throw new DomainError('forbidden');
  return review;
}

export const reviewService = {
  canReview(applicationId: string, userId: string): boolean {
    const application = db.applications.getById(applicationId);
    return (
      application !== undefined &&
      application.collaboration?.status === 'completed' &&
      parentSide(application) === userId &&
      specialistSide(application) !== userId &&
      !db.reviews.list().some((r) => r.applicationId === applicationId && r.authorId === userId)
    );
  },

  create(applicationId: string, values: ReviewFormValues): Review {
    const user = authService.requireUser();
    const data = reviewFormSchema.parse(values);
    if (!reviewService.canReview(applicationId, user.id)) throw new DomainError('reviewNotAllowed');
    const targetUserId = specialistSide(findApplication(applicationId));
    const review = db.reviews.create({
      ...data,
      applicationId,
      authorId: user.id,
      targetUserId,
      createdAt: now(),
      updatedAt: now(),
    });
    notify(targetUserId, 'reviewReceived', '/dashboard/reviews');
    return review;
  },

  update(id: string, values: ReviewFormValues): Review {
    ownReview(id);
    return db.reviews.update(id, { ...reviewFormSchema.parse(values), updatedAt: now() });
  },

  remove(id: string): void {
    ownReview(id);
    db.reviews.remove(id);
  },

  /** Ratings are always derived, never stored. */
  ratingFor(userId: string, reviews: readonly Review[] = db.reviews.list()): { average: number | null; count: number } {
    const own = reviews.filter((r) => r.targetUserId === userId);
    const sum = own.reduce((total, r) => total + r.rating, 0);
    return { average: own.length ? Math.round((sum / own.length) * 10) / 10 : null, count: own.length };
  },
};

export const favoriteService = {
  isFavorite(userId: string, targetType: FavoriteTarget, targetId: string): boolean {
    return db.favorites
      .list()
      .some((f) => f.userId === userId && f.targetType === targetType && f.targetId === targetId);
  },

  /** Returns the new state. */
  toggle(targetType: FavoriteTarget, targetId: string): boolean {
    const user = authService.requireUser();
    const existing = db.favorites
      .list()
      .find((f) => f.userId === user.id && f.targetType === targetType && f.targetId === targetId);
    if (existing) {
      db.favorites.remove(existing.id);
      return false;
    }
    const ownerId =
      targetType === 'specialist'
        ? db.specialistProfiles.getById(targetId)?.userId
        : db.requests.getById(targetId)?.ownerId;
    if (!ownerId) throw new DomainError('notFound');
    if (ownerId === user.id) throw new DomainError('ownFavorite');
    db.favorites.create({ userId: user.id, targetType, targetId, createdAt: now() });
    return true;
  },
};
