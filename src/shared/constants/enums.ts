export const ROLES = ['parent', 'specialist'] as const;
export const LOCALES = ['ru', 'en'] as const;
export const CATEGORIES = ['childcare', 'education', 'development'] as const;
export const SPECIALIZATIONS = [
  'nanny',
  'tutor',
  'preschool-teacher',
  'speech-therapist',
  'child-psychologist',
  'music-teacher',
  'art-teacher',
  'sports-coach',
] as const;
export const AGE_GROUPS = ['0-1', '1-3', '3-6', '6-10', '10-14', '14-18'] as const;
export const WORK_FORMATS = ['in-person', 'online', 'hybrid'] as const;
export const SCHEDULE_SLOTS = [
  'weekday-mornings',
  'weekday-afternoons',
  'weekday-evenings',
  'weekends',
] as const;
export const PRICE_UNITS = ['hour', 'session', 'day', 'month'] as const;
export const CURRENCIES = ['TJS', 'RUB', 'USD'] as const;
export const SPOKEN_LANGUAGES = ['ru', 'tg', 'en', 'uz'] as const;
export const EDUCATION_LEVELS = ['vocational', 'bachelor', 'master', 'doctorate'] as const;
export const CONTACT_METHODS = ['phone', 'email'] as const;
export const PUBLICATION_STATUSES = ['active', 'paused', 'closed'] as const;
export const PUBLICATION_TYPES = ['request', 'service'] as const;
export const APPLICATION_STATUSES = ['pending', 'accepted', 'rejected', 'withdrawn'] as const;
export const COLLABORATION_STATUSES = ['in-progress', 'completed'] as const;
export const FAVORITE_TARGETS = ['specialist', 'opportunity'] as const;
export const ACTIVITY_CATEGORIES = [
  'festival',
  'fair',
  'workshop',
  'training',
  'seminar',
  'meeting',
  'educational',
] as const;
export const REGISTRATION_STATUSES = ['registered', 'cancelled'] as const;
export const COMMUNITY_CATEGORIES = ['parenting', 'learning', 'health', 'professional'] as const;
export const NOTIFICATION_TYPES = [
  'applicationReceived',
  'applicationAccepted',
  'applicationRejected',
  'applicationWithdrawn',
  'collaborationCompleted',
  'reviewReceived',
  'welcome',
] as const;

export const DEFAULT_CURRENCY = 'TJS' satisfies (typeof CURRENCIES)[number];
export const PAGE_SIZE = 9;
