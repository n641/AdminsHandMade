import { useState, type FormEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { Info, Phone, Lock, Save, Lightbulb, Shield, ScrollText } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { InputField } from '@/components/ui/InputField'
import { TextareaField } from '@/components/ui/TextareaField'
import { ImageUploadField } from '@/components/ui/ImageUploadField'
import { PageSkeleton } from '@/components/ui/PageSkeleton'
import { ErrorState } from '@/components/ui/ErrorState'
import { formatDate } from '@/lib/format'
import { useStoreSettings } from './hooks/useStoreSettings'
import type { StoreSettings } from './types'

export function StoreSettingsPage() {
  const { t } = useTranslation('provider')
  const { data, isPending, isError, refetch } = useStoreSettings()

  if (isPending) return <PageSkeleton stats={3} />
  if (isError || !data) {
    return (
      <ErrorState
        title={t('states.error.title')}
        message={t('states.error.message')}
        retryLabel={t('states.error.retry')}
        onRetry={() => void refetch()}
      />
    )
  }

  // Remounts once data resolves, so uncontrolled fields seed from props (no effect).
  return <SettingsForm key="loaded" settings={data} />
}

function SettingsForm({ settings }: { settings: StoreSettings }) {
  const { t, i18n } = useTranslation('provider')
  const navigate = useNavigate()
  const [bio, setBio] = useState(settings.bio)
  const [bank, setBank] = useState(settings.bankDetails)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    // INTEGRATION SEAM: update the provider's store row, then refetch/toast.
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-ink">{t('storeSettings.title')}</h1>
        <p className="text-ink-muted">{t('storeSettings.subtitle')}</p>
      </div>

      <Card className="flex flex-col p-6 sm:p-8">
        {/* Basic info */}
        <SectionHeader icon={<Info className="size-5" aria-hidden />} iconClass="bg-warning/20 text-warning-ink" title={t('storeSettings.sections.basic')} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <InputField label={t('storeSettings.fields.storeName')} defaultValue={settings.storeName} />
          <InputField label={t('storeSettings.fields.tagline')} defaultValue={settings.tagline} placeholder={t('storeSettings.placeholders.tagline')} />
        </div>
        <TextareaField className="mt-4" label={t('storeSettings.fields.bio')} value={bio} onChange={(e) => setBio(e.target.value)} />
        <ImageUploadField className="mt-4" label={t('storeSettings.fields.logo')} hint={t('storeSettings.logoHint')} previewUrl={settings.logoUrl ?? undefined} />

        <hr className="my-8 border-line-soft" />

        {/* Contact & payments */}
        <SectionHeader icon={<Phone className="size-5" aria-hidden />} iconClass="bg-mint/30 text-teal-ink" title={t('storeSettings.sections.contact')} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label htmlFor="whatsapp" className="px-2 text-sm font-semibold text-ink-muted">{t('storeSettings.fields.whatsapp')}</label>
            <div className="flex items-center rounded-input border border-line bg-field ps-4 focus-within:border-brand">
              <span className="text-ink-muted">+20</span>
              <input id="whatsapp" inputMode="tel" defaultValue={settings.whatsapp} className="w-full bg-transparent px-3 py-[10px] text-base text-ink outline-none" />
            </div>
            <p className="px-2 text-xs text-ink-muted">{t('storeSettings.whatsappHint')}</p>
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="currency" className="px-2 text-sm font-semibold text-ink-muted">{t('storeSettings.fields.currency')}</label>
            <div className="flex items-center justify-between rounded-input border border-line bg-blush px-4 py-[10px] text-ink-muted">
              <span>{t('storeSettings.currencyValue')}</span>
              <Lock className="size-4" aria-hidden />
            </div>
          </div>
        </div>

        <TextareaField
          className="mt-4"
          rows={4}
          label={t('storeSettings.fields.bankDetails')}
          value={bank}
          onChange={(e) => setBank(e.target.value)}
        />
        <div className="mt-2 flex items-start gap-2 rounded-2xl bg-blush p-3 text-sm text-brand">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
          <p>{t('storeSettings.bankCallout')}</p>
        </div>

        {/* Footer */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line-soft pt-6">
          <p className="text-sm text-ink-muted">{t('storeSettings.lastUpdated', { date: formatDate(settings.updatedAt, i18n.language) })}</p>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => navigate('/provider/dashboard')} className="text-sm font-semibold text-ink-muted hover:text-brand">
              {t('common.cancel')}
            </button>
            <Button type="submit" variant="brand" className="w-auto gap-2 px-6 text-base">
              <Save className="size-4" aria-hidden />
              {t('storeSettings.save')}
            </Button>
          </div>
        </div>
      </Card>

      {/* Tip cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <TipCard icon={<Lightbulb className="size-5" aria-hidden />} title={t('storeSettings.tips.photos.title')} body={t('storeSettings.tips.photos.body')} />
        <TipCard icon={<Shield className="size-5" aria-hidden />} title={t('storeSettings.tips.trust.title')} body={t('storeSettings.tips.trust.body')} />
        <TipCard icon={<ScrollText className="size-5" aria-hidden />} title={t('storeSettings.tips.story.title')} body={t('storeSettings.tips.story.body')} />
      </div>
    </form>
  )
}

function SectionHeader({ icon, iconClass, title }: { icon: ReactNode; iconClass: string; title: string }) {
  return (
    <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-ink">
      <span className={cn('flex size-9 items-center justify-center rounded-xl', iconClass)}>{icon}</span>
      {title}
    </h2>
  )
}

function TipCard({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <Card className="flex flex-col gap-2 p-5">
      <span className="flex size-10 items-center justify-center rounded-xl bg-blush text-brand">{icon}</span>
      <p className="font-bold text-ink">{title}</p>
      <p className="text-sm text-ink-muted">{body}</p>
    </Card>
  )
}
