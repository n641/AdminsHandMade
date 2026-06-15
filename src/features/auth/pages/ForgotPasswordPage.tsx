import { ArrowRight, MailCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'
import { InputField } from '@/components/ui/InputField'
import { FormError } from '@/components/ui/FormError'
import { AuthLayout } from '../components/AuthLayout'
import { AuthCard } from '../components/AuthCard'
import { BackToLoginLink } from '../components/BackToLoginLink'
import { useForgotPassword } from '../hooks/useForgotPassword'
import illustration from '@/assets/auth/maker-illustration.png'
import stickerLogo from '@/assets/auth/sticker-logo.jpg'

function ForgotAside() {
  const { t } = useTranslation('auth')
  return (
    <>
      <div className="absolute start-16 top-16 size-32 rounded-[44px_25px_76px_67px] bg-teal/10" />
      <div className="absolute bottom-24 end-24 size-48 rounded-[115px_38px_67px_124px] bg-[#ffdea4]/20" />
      <div className="flex max-w-lg flex-col items-center gap-8">
        <img src={illustration} alt="" className="w-full max-w-md rounded-2xl object-contain" />
        <p className="text-center text-[32px] font-normal italic leading-10 text-ink-muted">
          {t('forgot.aside.quote')}
        </p>
      </div>
    </>
  )
}

export function ForgotPasswordPage() {
  const { t } = useTranslation('auth')
  const { form, onSubmit, formError, submittedEmail, isSubmitting } = useForgotPassword()
  const {
    register,
    formState: { errors },
  } = form

  return (
    <AuthLayout aside={<ForgotAside />} footerVariant="rights" footerLinks>
      <AuthCard className="border border-line-soft">
        <img src={stickerLogo} alt="HandMade" className="mx-auto size-40 rounded-3xl object-contain" />

        {submittedEmail ? (
          <div className="mt-2 flex flex-col items-center gap-4 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-success-surface text-success">
              <MailCheck className="size-7" aria-hidden />
            </span>
            <h1 className="text-2xl font-bold text-ink">{t('forgot.success.title')}</h1>
            <p className="text-ink-muted">
              {t('forgot.success.message', { email: submittedEmail })}
            </p>
            <BackToLoginLink className="mt-2" />
          </div>
        ) : (
          <>
            <div className="mt-2 text-center">
              <h1 className="text-[32px] leading-10 text-ink">{t('forgot.title')}</h1>
              <p className="mt-2 text-ink-muted">{t('forgot.subtitle')}</p>
            </div>

            <form onSubmit={onSubmit} noValidate className="mt-8 flex flex-col gap-4">
              {formError && <FormError message={formError} />}

              <InputField
                label={t('fields.email.label')}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder={t('fields.email.placeholder')}
                fieldClassName="rounded-full bg-field-alt"
                error={errors.email?.message ? t(errors.email.message) : undefined}
                {...register('email')}
              />

              <Button
                type="submit"
                variant="brand"
                isLoading={isSubmitting}
                className="mt-2"
                trailingIcon={<ArrowRight className="size-4 rtl:rotate-180" aria-hidden />}
              >
                {t('forgot.submit')}
              </Button>
            </form>

            <div className="mt-6 flex justify-center">
              <BackToLoginLink />
            </div>
          </>
        )}
      </AuthCard>
    </AuthLayout>
  )
}
