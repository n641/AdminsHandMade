import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'
import { PasswordInput } from '@/components/ui/PasswordInput'
import { FormError } from '@/components/ui/FormError'
import { Spinner } from '@/components/ui/Spinner'
import { AuthLayout } from '../components/AuthLayout'
import { AuthCard } from '../components/AuthCard'
import { BackToLoginLink } from '../components/BackToLoginLink'
import { useAuth } from '../context/useAuth'
import { useResetPassword } from '../hooks/useResetPassword'
import illustration from '@/assets/auth/maker-illustration.png'
import stickerLogo from '@/assets/auth/sticker-logo.jpg'
import accent from '@/assets/auth/reset-accent.svg'

function ResetAside() {
  const { t } = useTranslation('auth')
  return (
    <>
      <div className="absolute -start-20 -top-20 size-64 rounded-full bg-brand/5 blur-3xl" />
      <div className="absolute -bottom-20 -end-20 size-96 rounded-full bg-teal/10 blur-3xl" />
      <img src={accent} alt="" aria-hidden className="absolute bottom-10 start-1/3 w-48 opacity-20" />
      <div className="flex max-w-md flex-col items-center gap-2 text-center">
        <img src={illustration} alt="" className="mb-6 w-full max-w-md rounded-2xl object-contain" />
        <h2 className="text-[32px] font-bold text-ink">{t('reset.aside.title')}</h2>
        <p className="text-lg text-ink-muted">{t('reset.aside.subtitle')}</p>
      </div>
    </>
  )
}

export function ResetPasswordPage() {
  const { t } = useTranslation('auth')
  const { session, loading } = useAuth()
  const { form, onSubmit, formError, done, isSubmitting } = useResetPassword()
  const {
    register,
    formState: { errors },
  } = form

  function renderBody() {
    // Wait for the recovery session to be resolved from the URL before deciding.
    if (loading) {
      return (
        <div className="flex justify-center py-10 text-brand">
          <Spinner className="size-8" />
        </div>
      )
    }

    if (done) {
      return (
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-success-surface text-success">
            <CheckCircle2 className="size-7" aria-hidden />
          </span>
          <h1 className="text-2xl font-bold text-ink">{t('reset.success.title')}</h1>
          <p className="text-ink-muted">{t('reset.success.message')}</p>
          <Link to="/login" className="mt-2 text-sm font-semibold text-brand hover:text-brand/80">
            {t('reset.success.cta')}
          </Link>
        </div>
      )
    }

    // No recovery session → the link is missing, already used, or expired.
    if (!session) {
      return (
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="text-2xl font-bold text-ink">{t('reset.invalidLink.title')}</h1>
          <p className="text-ink-muted">{t('reset.invalidLink.message')}</p>
          <Link
            to="/forgot-password"
            className="mt-2 text-sm font-semibold text-brand hover:text-brand/80"
          >
            {t('reset.invalidLink.cta')}
          </Link>
        </div>
      )
    }

    return (
      <>
        <div className="text-center">
          <h1 className="text-[32px] font-bold leading-10 text-ink">{t('reset.title')}</h1>
          <p className="mt-2 text-ink-muted">{t('reset.subtitle')}</p>
        </div>

        <form onSubmit={onSubmit} noValidate className="mt-8 flex flex-col gap-4">
          {formError && <FormError message={formError} />}

          <PasswordInput
            label={t('reset.newPassword')}
            autoComplete="new-password"
            placeholder="••••••••"
            fieldClassName="rounded-field bg-field-alt"
            error={errors.password?.message ? t(errors.password.message) : undefined}
            {...register('password')}
          />

          <PasswordInput
            label={t('reset.confirmPassword')}
            autoComplete="new-password"
            placeholder="••••••••"
            fieldClassName="rounded-field bg-field-alt"
            error={errors.confirmPassword?.message ? t(errors.confirmPassword.message) : undefined}
            {...register('confirmPassword')}
          />

          <Button
            type="submit"
            variant="brand"
            isLoading={isSubmitting}
            className="mt-2"
            trailingIcon={<ArrowRight className="size-4 rtl:rotate-180" aria-hidden />}
          >
            {t('reset.submit')}
          </Button>
        </form>

        <div className="mt-6 flex justify-center">
          <BackToLoginLink className="text-brand" />
        </div>
      </>
    )
  }

  return (
    <AuthLayout aside={<ResetAside />} footerVariant="rights" footerLinks>
      <AuthCard className="rounded-input border border-line-soft p-8 sm:p-10">
        <div className="mb-7 flex justify-center">
          <span className="flex size-16 items-center justify-center rounded-2xl bg-surface shadow-[0_4px_10px_rgba(174,48,41,0.15)]">
            <img src={stickerLogo} alt="HandMade" className="size-16 rounded-2xl object-contain" />
          </span>
        </div>
        {renderBody()}
      </AuthCard>
    </AuthLayout>
  )
}
