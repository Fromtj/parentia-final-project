'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { authService, db, reviewService } from '@/shared/api';
import { Link, useRouter } from '@/shared/config/i18n/navigation';
import * as E from '@/shared/constants/enums';
import { parentOnboardingSchema, profileEditSchema, settingsSchema, specialistOnboardingSchema } from '@/shared/schemas';
import { Button, Card, ConfirmDialog, buttonClasses } from '@/shared/ui';
import { Page, SchemaForm, type Data, type FieldDef } from './kit';

const now = () => new Date().toISOString();
const contact: FieldDef = { name: 'preferredContact', label: 'contact', kind: 'multi', options: E.CONTACT_METHODS, ns: 'contactMethod' };
const schedule: FieldDef = { name: 'schedule', label: 'schedule', kind: 'multi', options: E.SCHEDULE_SLOTS, ns: 'schedule' };
const familyFields: FieldDef[] = [
  { name: 'city', label: 'city' },
  { name: 'childAgeGroups', label: 'age', kind: 'multi', options: E.AGE_GROUPS, ns: 'ageGroup' },
  { name: 'desiredSpecializations', label: 'specialization', kind: 'multi', options: E.SPECIALIZATIONS, ns: 'specialization' },
  { name: 'familyNeeds', label: 'needs', kind: 'long' }, schedule, contact,
];
const specialistFields: FieldDef[] = [
  { name: 'headline', label: 'title' }, { name: 'bio', label: 'bio', kind: 'long' }, { name: 'approach', label: 'approach', kind: 'long' },
  { name: 'category', label: 'category', kind: 'select', options: E.CATEGORIES, ns: 'category' },
  { name: 'mainSpecialization', label: 'specialization', kind: 'select', options: E.SPECIALIZATIONS, ns: 'specialization' },
  { name: 'education.0.institution', label: 'institution' }, { name: 'education.0.field', label: 'field' },
  { name: 'education.0.level', label: 'education', kind: 'select', options: E.EDUCATION_LEVELS, ns: 'educationLevel' },
  { name: 'qualifications', label: 'qualifications', kind: 'list' }, { name: 'skills', label: 'skills', kind: 'list' },
  { name: 'experienceYears', label: 'experience', kind: 'number' },
  { name: 'languages', label: 'languages', kind: 'multi', options: E.SPOKEN_LANGUAGES, ns: 'spokenLanguage' },
  { name: 'workFormats', label: 'format', kind: 'multi', options: E.WORK_FORMATS, ns: 'workFormat' },
  { name: 'city', label: 'city' }, schedule, { name: 'available', label: 'available', kind: 'bool' }, contact,
];

function FamilyForm({ d }: { d: Data }) {
  const current = d.parents.find((p) => p.userId === d.user.id);
  return <SchemaForm schema={parentOnboardingSchema} fields={familyFields} initial={current} onSave={(v) => {
    if (current) db.parentProfiles.update(current.id, { ...v, updatedAt: now() });
    else db.parentProfiles.create({ ...v, userId: d.user.id, createdAt: now(), updatedAt: now() });
  }} />;
}
export const FamilyPage = () => <Page title="family" role="parent">{(d) => <FamilyForm d={d} />}</Page>;

export function ProfilePage() {
  return (
    <Page title="profile">
      {(d) => {
        if (d.user.activeRole === 'parent') return <FamilyForm d={d} />;
        const current = d.specialists.find((p) => p.userId === d.user.id);
        return <SchemaForm schema={specialistOnboardingSchema} fields={specialistFields} initial={current} onSave={(v) => {
          // Only the first education entry is editable here; keep the rest.
          const education = [...v.education.slice(0, 1), ...(current?.education.slice(1) ?? [])];
          if (current) db.specialistProfiles.update(current.id, { ...v, education, updatedAt: now() });
          else db.specialistProfiles.create({ ...v, userId: d.user.id, createdAt: now(), updatedAt: now() });
        }} />;
      }}
    </Page>
  );
}

export const ProfileSettingsPage = () => (
  <Page title="account">
    {(d) => <SchemaForm schema={profileEditSchema} initial={d.user} onSave={(v) => db.users.update(d.user.id, { ...v, updatedAt: now() })}
      fields={[{ name: 'fullName', label: 'fullName' }, { name: 'email', label: 'email' }, { name: 'phone', label: 'phone' }]} />}
  </Page>
);

function Preferences({ title, fields }: { title: string; fields: FieldDef[] }) {
  return (
    <Page title={title}>
      {(d) => <SchemaForm schema={settingsSchema} fields={fields} initial={d.user}
        onSave={(v) => db.users.update(d.user.id, { privacy: { ...d.user.privacy, ...v.privacy }, notificationPreferences: { ...d.user.notificationPreferences, ...v.notificationPreferences }, language: v.language, updatedAt: now() })} />}
    </Page>
  );
}
const bools = (p: string, keys: string[]): FieldDef[] => keys.map((k) => ({ name: `${p}.${k}`, label: k, kind: 'bool' }));
const privacy = bools('privacy', ['showPhone', 'showEmail', 'showProfileInCatalog']);
const notify = bools('notificationPreferences', ['applications', 'reviews', 'community', 'activities']);
const language: FieldDef = { name: 'language', label: 'language', kind: 'select', options: E.LOCALES };
// settingsSchema validates the whole object, so each screen submits every field.
export const PrivacySettingsPage = () => <Preferences title="privacy" fields={[...privacy, ...notify, language]} />;
export const NotificationSettingsPage = () => <Preferences title="notificationSettings" fields={[...notify, ...privacy, language]} />;

export function SettingsPage() {
  const t = useTranslations('dash');
  const router = useRouter();
  const [confirm, setConfirm] = useState(false);
  return (
    <Page title="settings">
      {(d) => (
        <>
          <div className="flex flex-wrap gap-2">
            {[['profile', 'account'], ['privacy', 'privacy'], ['notifications', 'notificationSettings']].map(([path, key]) => <Link key={path} className={buttonClasses('secondary')} href={`/dashboard/settings/${path}`}>{t(key as string)}</Link>)}
          </div>
          {E.ROLES.filter((r) => !d.user.roles.includes(r)).map((r) => <Button key={r} variant="secondary" onClick={() => authService.addRole(r)}>{t(`add_${r}`)}</Button>)}
          <Card className="grid gap-3 p-4">
            <p>{t('passwordDemo')}</p>
          </Card>
          <Button variant="ghost" onClick={() => { authService.logout(); router.push('/'); }}>{t('logout')}</Button>
          <Button variant="danger" onClick={() => setConfirm(true)}>{t('deleteAccount')}</Button>
          <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} title={t('deleteAccount')} text={t('deleteDemo')}
            onConfirm={() => { authService.deleteAccount(); router.push('/'); }} />
        </>
      )}
    </Page>
  );
}

export function OverviewPage() {
  const t = useTranslations();
  return (
    <Page title="overview">
      {(d) => {
        const me = d.user.id;
        const parent = d.user.activeRole === 'parent';
        const stats: [string, string | number, string][] = parent ? [
          ['requests', d.requests.filter((r) => r.ownerId === me && r.status === 'active').length, '/requests'],
          ['received', d.applications.filter((a) => a.receiverId === me && a.publicationType === 'request').length, '/received'],
          ['sent', d.applications.filter((a) => a.senderId === me && a.publicationType === 'service').length, '/applications'],
          ['favorites', d.favorites.filter((f) => f.userId === me).length, '/favorites'],
        ] : [
          ['services', d.services.filter((s) => s.ownerId === me && s.status === 'active').length, '/services'],
          ['sent', d.applications.filter((a) => a.senderId === me && a.publicationType === 'request' && a.status === 'pending').length, '/applications'],
          ['received', d.applications.filter((a) => a.receiverId === me && a.publicationType === 'service').length, '/received'],
          ['rating', reviewService.ratingFor(me, d.reviews).average ?? '—', '/reviews'],
        ];
        const recent = d.notifications.filter((n) => n.userId === me).toReversed().slice(0, 5);
        return (
          <>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{stats.map(([key, value, href]) => <Link key={key} href={`/dashboard${href}`}><Card className="p-4"><p className="font-serif text-3xl">{value}</p><p className="text-sm">{t(`dash.${key}`)}</p></Card></Link>)}</div>
            <div className="flex flex-wrap gap-2">
              <Link className={buttonClasses()} href={parent ? '/dashboard/requests/create' : '/dashboard/services/create'}>{t('dash.create')}</Link>
              <Link className={buttonClasses('secondary')} href={parent ? '/specialists' : '/dashboard/opportunities'}>{t(parent ? 'dash.findSpecialist' : 'dash.browse')}</Link>
            </div>
            <h2 className="font-serif text-2xl">{t('dash.recent')}</h2>
            {recent.length ? recent.map((n) => <p key={n.id}>{n.href ? <Link className="underline" href={n.href}>{t(`notifications.types.${n.type}`)}</Link> : t(`notifications.types.${n.type}`)}</p>) : <p>{t('dash.noActivity')}</p>}
          </>
        );
      }}
    </Page>
  );
}
