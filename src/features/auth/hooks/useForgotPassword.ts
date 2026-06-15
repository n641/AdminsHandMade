import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslation } from 'react-i18next'
import { forgotPasswordSchema, type ForgotPasswordValues } from '../schemas'
import { requestPasswordReset } from '../api/authApi'
import { getAuthErrorKey } from '../lib/authErrors'

export function useForgotPassword() {
  const { t } = useTranslation('auth')
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)
  const form = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  })

  const onSubmit = form.handleSubmit(async ({ email }) => {
    setFormError(null)
    try {
      await requestPasswordReset(email, `${window.location.origin}/reset-password`)
      setSubmittedEmail(email)
    } catch (err) {
      setFormError(t(getAuthErrorKey(err)))
    }
  })

  return { form, onSubmit, formError, submittedEmail, isSubmitting: form.formState.isSubmitting }
}
