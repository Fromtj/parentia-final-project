import { z } from 'zod';
import {
  AGE_GROUPS,
  CATEGORIES,
  EDUCATION_LEVELS,
  PUBLICATION_STATUSES,
  SPECIALIZATIONS,
  WORK_FORMATS,
} from '../constants/enums';
import {
  contentTextSchema,
  idSchema,
  isoDateSchema,
  isoDateTimeSchema,
  longText,
  optionalText,
  priceSchema,
  requiredText,
  scheduleSchema,
  timestampsShape,
} from './primitives';

const serviceFields = {
  specialization: z.enum(SPECIALIZATIONS),
  price: priceSchema,
  ageGroups: z.array(z.enum(AGE_GROUPS)).min(1, 'validation.selectOne'),
  schedule: scheduleSchema,
  format: z.enum(WORK_FORMATS),
};

export const serviceFormSchema = z.object({
  ...serviceFields,
  title: requiredText(120),
  description: longText(),
});

export const serviceSchema = z.object({
  id: idSchema('service'),
  ownerId: idSchema('user'),
  ...serviceFields,
  title: contentTextSchema,
  description: contentTextSchema,
  status: z.enum(PUBLICATION_STATUSES),
  ...timestampsShape,
});

const requestFields = {
  category: z.enum(CATEGORIES),
  specialization: z.enum(SPECIALIZATIONS),
  ageGroup: z.enum(AGE_GROUPS),
  minExperienceYears: z.number({ error: 'validation.number' }).int().min(0, 'validation.positive').max(60),
  educationLevel: z.enum(EDUCATION_LEVELS).optional(),
  schedule: scheduleSchema,
  format: z.enum(WORK_FORMATS),
  budget: priceSchema,
  startDate: isoDateSchema,
};

export const requestFormSchema = z.object({
  ...requestFields,
  title: requiredText(120),
  description: longText(),
  requirements: optionalText(1000),
  city: requiredText(80),
});

export const requestSchema = z.object({
  id: idSchema('request'),
  ownerId: idSchema('user'),
  ...requestFields,
  title: contentTextSchema,
  description: contentTextSchema,
  requirements: contentTextSchema.optional(),
  city: contentTextSchema,
  status: z.enum(PUBLICATION_STATUSES),
  publishedAt: isoDateTimeSchema,
  updatedAt: isoDateTimeSchema,
});
