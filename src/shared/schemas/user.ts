import { z } from 'zod';
import {
  contactMethodsSchema,
  emailSchema,
  idSchema,
  localeSchema,
  passwordSchema,
  phoneSchema,
  requiredText,
  roleSchema,
  timestampsShape,
} from './primitives';

export const privacySchema = z.object({
  showPhone: z.boolean(),
  showEmail: z.boolean(),
  showProfileInCatalog: z.boolean(),
});

export const notificationPreferencesSchema = z.object({
  applications: z.boolean(),
  reviews: z.boolean(),
  community: z.boolean(),
  activities: z.boolean(),
});

/** Passwords are never part of the stored model: authentication is simulated. */
export const userSchema = z
  .object({
    id: idSchema('user'),
    fullName: requiredText(100),
    email: emailSchema,
    phone: phoneSchema,
    avatarUrl: z.string().optional(),
    roles: z.array(roleSchema).min(1),
    activeRole: roleSchema,
    language: localeSchema,
    privacy: privacySchema,
    notificationPreferences: notificationPreferencesSchema,
    ...timestampsShape,
  })
  .refine((user) => user.roles.includes(user.activeRole), {
    path: ['activeRole'],
    message: 'validation.invalid',
  });

const accountShape = {
  fullName: requiredText(100),
  email: emailSchema,
  phone: phoneSchema,
  avatarUrl: z.string().max(300_000, 'validation.fileTooLarge').optional(),
};

export const registrationSchema = z
  .object({
    ...accountShape,
    roles: z.array(roleSchema).min(1, 'validation.selectOne'),
    password: passwordSchema,
    passwordConfirmation: z.string().min(1, 'validation.required'),
    acceptTerms: z.boolean().refine((value) => value, 'validation.acceptTerms'),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    path: ['passwordConfirmation'],
    message: 'validation.passwordMismatch',
  });

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'validation.required'),
});

export const profileEditSchema = z.object(accountShape);

export const settingsSchema = z.object({
  language: localeSchema,
  privacy: privacySchema,
  notificationPreferences: notificationPreferencesSchema,
});

export const passwordChangeSchema = z
  .object({
    currentPassword: z.string().min(1, 'validation.required'),
    newPassword: passwordSchema,
    newPasswordConfirmation: z.string().min(1, 'validation.required'),
  })
  .refine((data) => data.newPassword === data.newPasswordConfirmation, {
    path: ['newPasswordConfirmation'],
    message: 'validation.passwordMismatch',
  });

export const preferredContactSchema = contactMethodsSchema.min(1, 'validation.selectOne');
