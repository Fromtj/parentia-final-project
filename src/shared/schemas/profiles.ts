import { z } from 'zod';
import {
  AGE_GROUPS,
  CATEGORIES,
  EDUCATION_LEVELS,
  SPECIALIZATIONS,
  SPOKEN_LANGUAGES,
  WORK_FORMATS,
} from '../constants/enums';
import {
  contentTextSchema,
  idSchema,
  longText,
  optionalText,
  priceSchema,
  requiredText,
  scheduleSchema,
  timestampsShape,
} from './primitives';
import { preferredContactSchema } from './user';

/* Privacy: only an age group is collected about a child. Never add names, photos or addresses. */
const parentFields = {
  city: requiredText(80),
  childAgeGroups: z.array(z.enum(AGE_GROUPS)).min(1, 'validation.selectOne'),
  desiredSpecializations: z.array(z.enum(SPECIALIZATIONS)).min(1, 'validation.selectOne'),
  schedule: scheduleSchema,
  budget: priceSchema.optional(),
  preferredContact: preferredContactSchema,
};

export const parentOnboardingSchema = z.object({
  ...parentFields,
  familyNeeds: longText(10, 1000),
});

export const parentProfileSchema = z.object({
  id: idSchema('parentProfile'),
  userId: idSchema('user'),
  ...parentFields,
  city: contentTextSchema,
  familyNeeds: contentTextSchema,
  ...timestampsShape,
});

export const educationSchema = z.object({
  institution: requiredText(160),
  level: z.enum(EDUCATION_LEVELS),
  field: requiredText(160),
  year: z.number().int().min(1950, 'validation.invalid').max(2100, 'validation.invalid').optional(),
});

const specialistFields = {
  category: z.enum(CATEGORIES),
  mainSpecialization: z.enum(SPECIALIZATIONS),
  qualifications: z.array(requiredText(160)),
  experienceYears: z.number({ error: 'validation.number' }).int().min(0, 'validation.positive').max(60),
  skills: z.array(requiredText(60)),
  languages: z.array(z.enum(SPOKEN_LANGUAGES)).min(1, 'validation.selectOne'),
  workFormats: z.array(z.enum(WORK_FORMATS)).min(1, 'validation.selectOne'),
  schedule: scheduleSchema,
  available: z.boolean(),
  preferredContact: preferredContactSchema,
};

/** Services are saved separately with `serviceFormSchema`. */
export const specialistOnboardingSchema = z.object({
  ...specialistFields,
  headline: requiredText(120),
  bio: longText(40, 2000),
  approach: optionalText(1000),
  city: requiredText(80),
  education: z.array(educationSchema).min(1, 'validation.selectOne'),
});

export const specialistProfileSchema = z.object({
  id: idSchema('specialistProfile'),
  userId: idSchema('user'),
  ...specialistFields,
  headline: contentTextSchema,
  bio: contentTextSchema,
  approach: contentTextSchema.optional(),
  city: contentTextSchema,
  education: z.array(
    educationSchema.extend({ institution: contentTextSchema, field: contentTextSchema }),
  ),
  qualifications: z.array(contentTextSchema),
  skills: z.array(contentTextSchema),
  ...timestampsShape,
});
