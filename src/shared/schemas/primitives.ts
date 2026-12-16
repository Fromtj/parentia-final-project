import { z } from 'zod';
import {
  CONTACT_METHODS,
  CURRENCIES,
  LOCALES,
  PRICE_UNITS,
  ROLES,
  SCHEDULE_SLOTS,
} from '../constants/enums';

/*
 * Error messages are translation keys from the "validation" namespace.
 * <FormField> translates them; never put literal copy in a schema.
 */

export const ID_PREFIXES = {
  user: 'usr',
  parentProfile: 'par',
  specialistProfile: 'spc',
  service: 'svc',
  request: 'req',
  application: 'app',
  review: 'rev',
  favorite: 'fav',
  activity: 'act',
  activityRegistration: 'reg',
  communityGroup: 'grp',
  discussion: 'dsc',
  comment: 'cmt',
  notification: 'ntf',
  contactMessage: 'msg',
} as const;

export type IdKind = keyof typeof ID_PREFIXES;

export const idSchema = (kind: IdKind) =>
  z.string().regex(new RegExp(`^${ID_PREFIXES[kind]}_[A-Za-z0-9-]+$`), 'validation.invalid');

export const isoDateTimeSchema = z.iso.datetime({ error: 'validation.date' });
export const isoDateSchema = z.iso.date({ error: 'validation.date' });

export const requiredText = (max = 200) =>
  z.string().trim().min(1, 'validation.required').max(max, 'validation.tooLong');

export const longText = (min = 20, max = 2000) =>
  z.string().trim().min(min, 'validation.textTooShort').max(max, 'validation.tooLong');

export const optionalText = (max = 2000) => z.string().trim().max(max, 'validation.tooLong').optional();

/** Seeded demo content is bilingual; content typed by a user is a plain string. */
export const contentTextSchema = z.union([
  z.string(),
  z.object({ ru: z.string(), en: z.string() }),
]);

export const emailSchema = z.string().trim().toLowerCase().pipe(z.email({ error: 'validation.email' }));

export const phoneSchema = z
  .string()
  .trim()
  .regex(/^\+?[0-9\s()-]{7,20}$/, 'validation.phone');

export const passwordSchema = z
  .string()
  .min(8, 'validation.passwordMin')
  .max(72, 'validation.tooLong')
  .regex(/(?=.*\p{L})(?=.*\d)/u, 'validation.passwordWeak');

export const roleSchema = z.enum(ROLES);
export const localeSchema = z.enum(LOCALES);
export const contactMethodsSchema = z.array(z.enum(CONTACT_METHODS));
export const scheduleSchema = z.array(z.enum(SCHEDULE_SLOTS)).min(1, 'validation.selectOne');

export const priceSchema = z.object({
  amount: z
    .number({ error: 'validation.number' })
    .int('validation.integer')
    .min(0, 'validation.positive')
    .max(1_000_000, 'validation.tooLarge'),
  currency: z.enum(CURRENCIES),
  unit: z.enum(PRICE_UNITS),
});

export const timestampsShape = {
  createdAt: isoDateTimeSchema,
  updatedAt: isoDateTimeSchema,
};
