import { describe, expect, it } from 'vitest';
import { loadMessages, MESSAGE_FILES } from '@/shared/config/i18n/messages';
import * as constants from '@/shared/constants/enums';

const keys = (value: unknown, prefix = ''): string[] =>
  typeof value === 'object' && value !== null
    ? Object.entries(value).flatMap(([key, child]) => keys(child, `${prefix}${key}.`))
    : [prefix.slice(0, -1)];

describe('translations', () => {
  it('has identical keys in ru and en', async () => {
    expect(keys(await loadMessages('en')).sort()).toEqual(keys(await loadMessages('ru')).sort());
  });

  it('never repeats a top-level namespace across files', async () => {
    const names: string[] = [];
    for (const file of MESSAGE_FILES) {
      const file_ = await import(`../src/shared/config/i18n/messages/ru/${file}.json`);
      names.push(...Object.keys(file_.default));
    }
    expect(new Set(names).size).toBe(names.length);
  });

  it('labels every shared enum value', async () => {
    const all = keys(await loadMessages('ru'));
    const groups = {
      'enums.specialization': constants.SPECIALIZATIONS,
      'enums.schedule': constants.SCHEDULE_SLOTS,
      'enums.activityCategory': constants.ACTIVITY_CATEGORIES,
      'enums.applicationStatus': constants.APPLICATION_STATUSES,
      'notifications.types': constants.NOTIFICATION_TYPES,
    };
    for (const [group, values] of Object.entries(groups)) {
      for (const value of values) expect(all).toContain(`${group}.${value}`);
    }
  });
});
