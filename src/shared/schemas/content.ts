import { z } from 'zod';
import {
  ACTIVITY_CATEGORIES,
  COMMUNITY_CATEGORIES,
  REGISTRATION_STATUSES,
  WORK_FORMATS,
} from '../constants/enums';
import {
  contentTextSchema,
  emailSchema,
  idSchema,
  isoDateTimeSchema,
  longText,
  priceSchema,
  requiredText,
  timestampsShape,
} from './primitives';

export const activitySchema = z.object({
  id: idSchema('activity'),
  title: contentTextSchema,
  description: contentTextSchema,
  category: z.enum(ACTIVITY_CATEGORIES),
  format: z.enum(WORK_FORMATS),
  city: contentTextSchema.optional(),
  venue: contentTextSchema.optional(),
  organizer: contentTextSchema,
  startsAt: isoDateTimeSchema,
  endsAt: isoDateTimeSchema,
  publishedAt: isoDateTimeSchema,
  capacity: z.number().int().positive().optional(),
  /** Omitted means free of charge. */
  price: priceSchema.pick({ amount: true, currency: true }).optional(),
});

export const activityRegistrationSchema = z.object({
  id: idSchema('activityRegistration'),
  activityId: idSchema('activity'),
  userId: idSchema('user'),
  status: z.enum(REGISTRATION_STATUSES),
  ...timestampsShape,
});

export const communityGroupSchema = z.object({
  id: idSchema('communityGroup'),
  name: contentTextSchema,
  description: contentTextSchema,
  category: z.enum(COMMUNITY_CATEGORIES),
});

export const discussionFormSchema = z.object({
  groupId: idSchema('communityGroup'),
  category: z.enum(COMMUNITY_CATEGORIES),
  title: requiredText(140),
  body: longText(20, 4000),
});

export const discussionSchema = discussionFormSchema.extend({
  id: idSchema('discussion'),
  authorId: idSchema('user'),
  title: contentTextSchema,
  body: contentTextSchema,
  ...timestampsShape,
});

export const commentFormSchema = z.object({ body: requiredText(1000) });

export const commentSchema = z.object({
  id: idSchema('comment'),
  discussionId: idSchema('discussion'),
  authorId: idSchema('user'),
  /** null for a top-level comment, otherwise the comment being replied to (one level). */
  parentCommentId: idSchema('comment').nullable(),
  body: contentTextSchema,
  ...timestampsShape,
});

export const contactMessageFormSchema = z.object({
  name: requiredText(100),
  email: emailSchema,
  subject: requiredText(140),
  message: longText(20, 2000),
});

export const contactMessageSchema = contactMessageFormSchema.extend({
  id: idSchema('contactMessage'),
  createdAt: isoDateTimeSchema,
});
