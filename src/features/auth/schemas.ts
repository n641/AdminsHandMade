import { z } from 'zod'

/**
 * Messages are i18n keys (namespace `auth`), resolved with `t()` at render time
 * so validation stays language-agnostic.
 */
const emailField = z
  .string()
  .trim()
  .min(1, 'validation.email.required')
  .pipe(z.email('validation.email.invalid'))

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, 'validation.password.required'),
})

export const forgotPasswordSchema = z.object({
  email: emailField,
})

export const resetPasswordSchema = z
  .object({
    password: z.string().min(8, 'validation.password.min'),
    confirmPassword: z.string().min(1, 'validation.confirmPassword.required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'validation.confirmPassword.mismatch',
    path: ['confirmPassword'],
  })

export type LoginValues = z.infer<typeof loginSchema>
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>
