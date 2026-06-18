import type { ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, User, Store, Landmark, UserPlus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { InputField } from '@/components/ui/InputField'
import { TextareaField } from '@/components/ui/TextareaField'
import { Select } from '@/components/ui/Select'
import { createProviderSchema, type CreateProviderValues } from './schemas'

// Static for now; integration will populate from the categories query.
const CATEGORY_VALUES = ['pottery', 'textiles', 'jewelry', 'woodwork', 'home_decor', 'leather'] as const

export function CreateProviderPage() {
  const { t } = useTranslation('superAdmin')
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateProviderValues>({ resolver: zodResolver(createProviderSchema) })

  const onSubmit = handleSubmit(async () => {
    // INTEGRATION SEAM: call the `create_provider` RPC with the form values, then redirect.
    navigate('/admin/providers')
  })

  const categoryOptions = CATEGORY_VALUES.map((value) => ({ value, label: t(`createProvider.categories.${value}`) }))
  const err = (key?: string) => (key ? t(key) : undefined)

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-brand">{t('createProvider.title')}</h1>
          <p className="text-ink-muted">{t('createProvider.subtitle')}</p>
        </div>
        <Link to="/admin/providers" className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:underline">
          <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
          {t('createProvider.backToList')}
        </Link>
      </div>

      <Card className="rounded-card p-6 sm:p-8">
        <form onSubmit={onSubmit} noValidate className="flex flex-col">
          <FormSection icon={<User className="size-5" aria-hidden />} title={t('createProvider.sections.owner')}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <InputField
                label={t('createProvider.fields.ownerName')}
                placeholder={t('createProvider.placeholders.ownerName')}
                error={err(errors.ownerName?.message)}
                {...register('ownerName')}
              />
              <InputField
                label={t('createProvider.fields.email')}
                type="email"
                placeholder={t('createProvider.placeholders.email')}
                error={err(errors.email?.message)}
                {...register('email')}
              />
            </div>
          </FormSection>

          <FormSection icon={<Store className="size-5" aria-hidden />} title={t('createProvider.sections.store')}>
            <InputField
              label={t('createProvider.fields.storeName')}
              placeholder={t('createProvider.placeholders.storeName')}
              error={err(errors.storeName?.message)}
              {...register('storeName')}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex w-full flex-col gap-1">
                <label htmlFor="category" className="px-2 text-sm font-semibold tracking-[0.14px] text-ink-muted">
                  {t('createProvider.fields.category')}
                </label>
                <Select
                  id="category"
                  label={t('createProvider.fields.category')}
                  options={categoryOptions}
                  placeholder={t('createProvider.placeholders.category')}
                  className="w-full"
                  selectClassName="rounded-input bg-field py-[10px]"
                  {...register('category')}
                />
                {errors.category && <p role="alert" className="px-2 text-sm text-danger">{err(errors.category.message)}</p>}
              </div>

              <div className="flex w-full flex-col gap-1">
                <label htmlFor="whatsapp" className="px-2 text-sm font-semibold tracking-[0.14px] text-ink-muted">
                  {t('createProvider.fields.whatsapp')}
                </label>
                <div
                  className={cn(
                    'flex items-center rounded-input border border-line bg-field ps-4 transition-colors focus-within:border-brand',
                    errors.whatsapp && 'border-danger',
                  )}
                >
                  <span className="text-ink-muted">+20</span>
                  <input
                    id="whatsapp"
                    inputMode="tel"
                    placeholder={t('createProvider.placeholders.whatsapp')}
                    className="w-full bg-transparent px-3 py-[10px] text-base text-ink outline-none placeholder:text-placeholder"
                    {...register('whatsapp')}
                  />
                </div>
                {errors.whatsapp && <p role="alert" className="px-2 text-sm text-danger">{err(errors.whatsapp.message)}</p>}
              </div>
            </div>
          </FormSection>

          <FormSection icon={<Landmark className="size-5" aria-hidden />} title={t('createProvider.sections.financials')} last>
            <TextareaField
              label={t('createProvider.fields.bankDetails')}
              placeholder={t('createProvider.placeholders.bankDetails')}
              hint={t('createProvider.hints.bankDetails')}
              error={err(errors.bankDetails?.message)}
              {...register('bankDetails')}
            />
          </FormSection>

          <div className="grid grid-cols-1 gap-3 pt-6 sm:grid-cols-2">
            <Button type="submit" variant="brand" isLoading={isSubmitting} className="gap-2">
              <UserPlus className="size-4" aria-hidden />
              {t('createProvider.submit')}
            </Button>
            <Button
              type="button"
              onClick={() => navigate('/admin/providers')}
              className="bg-mint text-teal-ink shadow-none hover:bg-mint/80"
            >
              {t('createProvider.cancel')}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

function FormSection({
  icon,
  title,
  children,
  last,
}: {
  icon: ReactNode
  title: string
  children: ReactNode
  last?: boolean
}) {
  return (
    <section className={cn('flex flex-col gap-4 py-6', !last && 'border-b border-line-soft', 'first:pt-0')}>
      <div className="flex items-center gap-2 text-ink">
        <span className="flex size-9 items-center justify-center rounded-xl bg-blush text-brand">{icon}</span>
        <h2 className="text-lg font-bold">{title}</h2>
      </div>
      {children}
    </section>
  )
}
