import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslation } from 'react-i18next'
import { resetPasswordSchema, type ResetPasswordValues } from '../schemas'
import { signOut, updatePassword } from '../api/authApi'
import { getAuthErrorKey } from '../lib/authErrors'

export function useResetPassword() {
  const { t } = useTranslation('auth')
  const [done, setDone] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const form = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  })

  const onSubmit = form.handleSubmit(async ({ password }) => {
    setFormError(null)
    try {
      await updatePassword(password)
      // Invalidate the recovery session so the new password is used to sign in.
      await signOut()
      setDone(true)
    } catch (err) {
      setFormError(t(getAuthErrorKey(err)))
    }
  })

  return { form, onSubmit, formError, done, isSubmitting: form.formState.isSubmitting }
}
