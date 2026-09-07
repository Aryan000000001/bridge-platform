import { z } from 'zod';

const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9\s-]{10,15}$/, 'Enter a valid phone number.');
const password = z.string().min(8, 'Use at least 8 characters.');

/** Client-side schema for the login presentation. */
export const loginSchema = z.object({ phone, password, rememberMe: z.boolean() });
/** Client-side schema for the sign-up presentation. */
export const signupSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Enter your full name.'),
    phone,
    email: z.string().email('Enter a valid email.'),
    password,
    confirmPassword: z.string(),
    referralCode: z.string().trim(),
    terms: z.boolean().refine(Boolean, 'Please accept the terms.'),
    privacy: z.boolean().refine(Boolean, 'Please accept the privacy policy.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match.',
  });
/** Client-side schema for the OTP presentation. */
export const otpSchema = z.object({ code: z.string().length(6, 'Enter all 6 digits.') });
/** Client-side schema for requesting a password reset. */
export const forgotPasswordSchema = z.object({ phone });
/** Client-side schema for choosing a new password. */
export const resetPasswordSchema = z
  .object({ password, confirmPassword: z.string() })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match.',
  });

export type LoginValues = z.infer<typeof loginSchema>;
export type SignupValues = z.infer<typeof signupSchema>;
export type OtpValues = z.infer<typeof otpSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
