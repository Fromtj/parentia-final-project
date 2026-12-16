import * as schemas from '../schemas';
import { createRepository } from './repository';

export const db = {
  users: createRepository('users', 'user', schemas.userSchema),
  parentProfiles: createRepository('parentProfiles', 'parentProfile', schemas.parentProfileSchema),
  specialistProfiles: createRepository('specialistProfiles', 'specialistProfile', schemas.specialistProfileSchema),
  services: createRepository('services', 'service', schemas.serviceSchema),
  requests: createRepository('requests', 'request', schemas.requestSchema),
  applications: createRepository('applications', 'application', schemas.applicationSchema),
  reviews: createRepository('reviews', 'review', schemas.reviewSchema),
  favorites: createRepository('favorites', 'favorite', schemas.favoriteSchema),
  activities: createRepository('activities', 'activity', schemas.activitySchema),
  activityRegistrations: createRepository('activityRegistrations', 'activityRegistration', schemas.activityRegistrationSchema),
  communityGroups: createRepository('communityGroups', 'communityGroup', schemas.communityGroupSchema),
  discussions: createRepository('discussions', 'discussion', schemas.discussionSchema),
  comments: createRepository('comments', 'comment', schemas.commentSchema),
  notifications: createRepository('notifications', 'notification', schemas.notificationSchema),
  contactMessages: createRepository('contactMessages', 'contactMessage', schemas.contactMessageSchema),
};

export type Db = typeof db;
export type CollectionName = keyof Db;
