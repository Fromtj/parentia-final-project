import { beforeEach, describe, expect, it, vi } from 'vitest';
import { applicationService, authService, db, favoriteService, initDemoData, reviewService, STORAGE_KEYS } from '@/shared/api';
import { seed } from '@/shared/api/seed';

const data = new Map<string, string>();
const localStorageStub = new Proxy(
  {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    removeItem: (key: string) => void data.delete(key),
  },
  { ownKeys: () => [...data.keys()], getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }) },
);
vi.stubGlobal('window', { localStorage: localStorageStub, addEventListener() {}, removeEventListener() {} });

const offer = { message: 'I would be glad to help your family.', experienceOrNeeds: '5 years', schedule: ['weekends' as const], sharedContacts: ['email' as const] };
const code = (value: string) => expect.objectContaining({ code: value });

beforeEach(() => {
  data.clear();
  initDemoData();
});

describe('storage', () => {
  it('seeds only records that satisfy the schemas', () => {
    for (const [name, records] of Object.entries(seed)) {
      expect(db[name as keyof typeof db].list()).toHaveLength(records.length);
    }
  });

  it('keeps user changes and deletions on the next load', () => {
    db.activities.remove('act_seminar');
    initDemoData();
    expect(db.activities.getById('act_seminar')).toBeUndefined();
  });

  it('recovers from malformed data and keeps a backup', () => {
    const key = STORAGE_KEYS.collection('activities');
    data.set(key, '{broken');
    expect(db.activities.list()).toEqual([]);
    initDemoData();
    expect(db.activities.list().length).toBeGreaterThan(0);
    expect(data.has(STORAGE_KEYS.corrupted(key))).toBe(true);
  });
});

describe('domain rules', () => {
  it('rejects duplicate and self applications', () => {
    authService.signInAs('usr_specialist');
    applicationService.create('request', 'req_speech', offer);
    expect(() => applicationService.create('request', 'req_speech', offer)).toThrow(code('duplicateApplication'));
    authService.signInAs('usr_both');
    expect(() => applicationService.create('request', 'req_speech', offer)).toThrow(code('ownPublication'));
  });

  it('exposes only consented contacts, and only after acceptance', () => {
    authService.signInAs('usr_specialist');
    const sent = applicationService.create('request', 'req_speech', offer);
    expect(applicationService.visibleContacts(sent, 'usr_both')).toEqual({});
    expect(() => applicationService.accept(sent.id, [])).toThrow(code('forbidden'));
    authService.signInAs('usr_both');
    const accepted = applicationService.accept(sent.id, ['phone']);
    expect(applicationService.visibleContacts(accepted, 'usr_both').phone).toBeUndefined();
    expect(applicationService.visibleContacts(accepted, 'usr_specialist').email).toBeUndefined();
    expect(applicationService.visibleContacts(accepted, 'usr_specialist').phone).toBeDefined();
    expect(applicationService.visibleContacts(accepted, 'usr_coach')).toEqual({});
  });

  it('allows one review, only after completion', () => {
    authService.signInAs('usr_specialist');
    const sent = applicationService.create('request', 'req_speech', offer);
    authService.signInAs('usr_both');
    applicationService.accept(sent.id, []);
    const review = { rating: 4, text: 'Very good sessions.' };
    expect(() => reviewService.create(sent.id, review)).toThrow(code('reviewNotAllowed'));
    applicationService.complete(sent.id);
    reviewService.create(sent.id, review);
    expect(() => reviewService.create(sent.id, review)).toThrow(code('reviewNotAllowed'));
    expect(reviewService.ratingFor('usr_specialist')).toEqual({ average: 4.5, count: 2 });
  });

  it('blocks favoriting yourself and toggles others', () => {
    authService.signInAs('usr_both');
    expect(() => favoriteService.toggle('specialist', 'spc_both')).toThrow(code('ownFavorite'));
    expect(favoriteService.toggle('specialist', 'spc_coach')).toBe(true);
    expect(favoriteService.toggle('specialist', 'spc_coach')).toBe(false);
  });

  it('switches roles without losing profile data', () => {
    authService.signInAs('usr_both');
    authService.setActiveRole('specialist');
    expect(db.parentProfiles.getById('par_both')).toBeDefined();
    expect(db.specialistProfiles.getById('spc_both')).toBeDefined();
  });

  it('keeps application history when an account is deleted', () => {
    authService.signInAs('usr_parent');
    authService.deleteAccount();
    expect(db.users.getById('usr_parent')).toBeUndefined();
    expect(db.applications.list()).toHaveLength(2);
    expect(db.applications.getById('app_pending')?.status).toBe('rejected');
  });
});
