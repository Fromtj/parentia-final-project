import { z } from 'zod';
import {
  APPLICATION_STATUSES,
  COLLABORATION_STATUSES,
  FAVORITE_TARGETS,
  NOTIFICATION_TYPES,
  PUBLICATION_TYPES,
} from '../constants/enums';
import {
  contactMethodsSchema,
  contentTextSchema,
  idSchema,
  isoDateTimeSchema,
  longText,
  priceSchema,
  requiredText,
  scheduleSchema,
  timestampsShape,
} from './primitives';

const applicationFields = {
  proposedPrice: priceSchema.optional(),
  schedule: scheduleSchema,
  /** Contact methods the sender agrees to reveal if the application is accepted. */
  sharedContacts: contactMethodsSchema,
};

export const applicationFormSchema = z.object({
  ...applicationFields,
  message: longText(20, 1000),
  experienceOrNeeds: requiredText(1000),
});

export const applicationSchema = z.object({
  id: idSchema('application'),
  senderId: idSchema('user'),
  receiverId: idSchema('user'),
  publicationId: z.union([idSchema('request'), idSchema('service')]),
  publicationType: z.enum(PUBLICATION_TYPES),
  /** Snapshot, so history stays readable after the publication is deleted. */
  publicationTitle: contentTextSchema,
  ...applicationFields,
  message: contentTextSchema,
  experienceOrNeeds: contentTextSchema,
  /** Contact methods the receiver agreed to reveal when accepting. */
  receiverSharedContacts: contactMethodsSchema,
  status: z.enum(APPLICATION_STATUSES),
  collaboration: z
    .object({
      status: z.enum(COLLABORATION_STATUSES),
      completedAt: isoDateTimeSchema.optional(),
    })
    .nullable(),
  ...timestampsShape,
});

export const reviewFormSchema = z.object({
  rating: z.number({ error: 'validation.rating' }).int().min(1, 'validation.rating').max(5, 'validation.rating'),
  text: longText(10, 1000),
});

export const reviewSchema = z.object({
  id: idSchema('review'),
  authorId: idSchema('user'),
  targetUserId: idSchema('user'),
  applicationId: idSchema('application'),
  rating: z.number().int().min(1).max(5),
  text: contentTextSchema,
  ...timestampsShape,
});

export const favoriteSchema = z.object({
  id: idSchema('favorite'),
  userId: idSchema('user'),
  targetType: z.enum(FAVORITE_TARGETS),
  /** SpecialistProfile id for "specialist", Request id for "opportunity". */
  targetId: z.union([idSchema('specialistProfile'), idSchema('request')]),
  createdAt: isoDateTimeSchema,
});

export const notificationSchema = z.object({
  id: idSchema('notification'),
  userId: idSchema('user'),
  type: z.enum(NOTIFICATION_TYPES),
  href: z.string().optional(),
  read: z.boolean(),
  createdAt: isoDateTimeSchema,
});
