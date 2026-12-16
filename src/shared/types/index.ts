import type { z } from 'zod';
import type {
  LOCALES,
  CATEGORIES,
  SPECIALIZATIONS,
  AGE_GROUPS,
  WORK_FORMATS,
  SCHEDULE_SLOTS,
  CONTACT_METHODS,
  PUBLICATION_STATUSES,
  PUBLICATION_TYPES,
  APPLICATION_STATUSES,
  FAVORITE_TARGETS,
  ACTIVITY_CATEGORIES,
  NOTIFICATION_TYPES,
} from '../constants/enums';
import type {
  userSchema,
  parentProfileSchema,
  specialistProfileSchema,
  educationSchema,
  serviceSchema,
  requestSchema,
  applicationSchema,
  reviewSchema,
  favoriteSchema,
  activitySchema,
  activityRegistrationSchema,
  communityGroupSchema,
  discussionSchema,
  commentSchema,
  notificationSchema,
  contactMessageSchema,
  contentTextSchema,
  priceSchema,
  roleSchema,
  privacySchema,
  registrationSchema,
  loginSchema,
  profileEditSchema,
  settingsSchema,
  passwordChangeSchema,
  parentOnboardingSchema,
  specialistOnboardingSchema,
  serviceFormSchema,
  requestFormSchema,
  applicationFormSchema,
  reviewFormSchema,
  discussionFormSchema,
  commentFormSchema,
  contactMessageFormSchema,
} from '../schemas';

export type User = z.infer<typeof userSchema>;
export type ParentProfile = z.infer<typeof parentProfileSchema>;
export type SpecialistProfile = z.infer<typeof specialistProfileSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Service = z.infer<typeof serviceSchema>;
export type Request = z.infer<typeof requestSchema>;
export type Application = z.infer<typeof applicationSchema>;
export type Review = z.infer<typeof reviewSchema>;
export type Favorite = z.infer<typeof favoriteSchema>;
export type Activity = z.infer<typeof activitySchema>;
export type ActivityRegistration = z.infer<typeof activityRegistrationSchema>;
export type CommunityGroup = z.infer<typeof communityGroupSchema>;
export type Discussion = z.infer<typeof discussionSchema>;
export type Comment = z.infer<typeof commentSchema>;
export type Notification = z.infer<typeof notificationSchema>;
export type ContactMessage = z.infer<typeof contactMessageSchema>;
export type ContentText = z.infer<typeof contentTextSchema>;
export type Price = z.infer<typeof priceSchema>;
export type Role = z.infer<typeof roleSchema>;
export type Privacy = z.infer<typeof privacySchema>;
export type RegistrationValues = z.infer<typeof registrationSchema>;
export type LoginValues = z.infer<typeof loginSchema>;
export type ProfileEditValues = z.infer<typeof profileEditSchema>;
export type SettingsValues = z.infer<typeof settingsSchema>;
export type PasswordChangeValues = z.infer<typeof passwordChangeSchema>;
export type ParentOnboardingValues = z.infer<typeof parentOnboardingSchema>;
export type SpecialistOnboardingValues = z.infer<typeof specialistOnboardingSchema>;
export type ServiceFormValues = z.infer<typeof serviceFormSchema>;
export type RequestFormValues = z.infer<typeof requestFormSchema>;
export type ApplicationFormValues = z.infer<typeof applicationFormSchema>;
export type ReviewFormValues = z.infer<typeof reviewFormSchema>;
export type DiscussionFormValues = z.infer<typeof discussionFormSchema>;
export type CommentFormValues = z.infer<typeof commentFormSchema>;
export type ContactMessageFormValues = z.infer<typeof contactMessageFormSchema>;

export type Locale = (typeof LOCALES)[number];
export type Category = (typeof CATEGORIES)[number];
export type Specialization = (typeof SPECIALIZATIONS)[number];
export type AgeGroup = (typeof AGE_GROUPS)[number];
export type WorkFormat = (typeof WORK_FORMATS)[number];
export type ScheduleSlot = (typeof SCHEDULE_SLOTS)[number];
export type ContactMethod = (typeof CONTACT_METHODS)[number];
export type PublicationStatus = (typeof PUBLICATION_STATUSES)[number];
export type PublicationType = (typeof PUBLICATION_TYPES)[number];
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];
export type FavoriteTarget = (typeof FAVORITE_TARGETS)[number];
export type ActivityCategory = (typeof ACTIVITY_CATEGORIES)[number];
export type NotificationType = (typeof NOTIFICATION_TYPES)[number];

export interface PageResult<T> {
  items: T[];
  total: number;
  page: number;
  pageCount: number;
}
