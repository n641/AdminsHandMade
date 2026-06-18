import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { InputField } from '@/components/ui/InputField'
import { ImageUploadField } from '@/components/ui/ImageUploadField'
import { Toggle } from '@/components/ui/Toggle'
import type { BannerRow } from '../types'

interface BannerFormModalProps {
  open: boolean
  onClose: () => void
  banner?: BannerRow | null
}

export function BannerFormModal({ open, onClose, banner }: BannerFormModalProps) {
  const { t } = useTranslation('superAdmin')
  const isEdit = Boolean(banner)
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? t('banners.form.editTitle') : t('banners.form.addTitle')}
      closeLabel={t('common.close')}
      footer={
        <>
          <Button type="button" onClick={onClose} className="w-auto bg-blush px-6 text-ink-muted shadow-none hover:bg-line-soft">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="banner-form" variant="brand" className="w-auto px-6">
            {isEdit ? t('common.save') : t('banners.form.create')}
          </Button>
        </>
      }
    >
      <BannerForm key={banner?.id ?? 'new'} banner={banner} onClose={onClose} />
    </Modal>
  )
}

function BannerForm({ banner, onClose }: { banner?: BannerRow | null; onClose: () => void }) {
  const { t } = useTranslation('superAdmin')
  const [title, setTitle] = useState(banner?.title ?? '')
  const [subtitle, setSubtitle] = useState(banner?.subtitle ?? '')
  const [destination, setDestination] = useState(banner?.destination ?? '')
  const [order, setOrder] = useState(banner ? String(banner.order) : '')
  const [active, setActive] = useState(banner?.active ?? false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    // INTEGRATION SEAM: create/update the banner, then close.
    onClose()
  }

  return (
    <form id="banner-form" onSubmit={onSubmit} className="flex flex-col gap-4">
      <ImageUploadField label={t('banners.form.image')} hint={t('banners.form.imageHint')} previewUrl={banner?.imageUrl ?? undefined} />
      <InputField label={t('banners.form.bannerTitle')} value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t('banners.form.titlePlaceholder')} />
      <InputField label={t('banners.form.subtitle')} value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder={t('banners.form.subtitlePlaceholder')} />
      <InputField label={t('banners.form.destination')} value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="/category/ceramics" />
      <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
        <InputField label={t('banners.form.order')} type="number" min={1} value={order} onChange={(e) => setOrder(e.target.value)} placeholder="1" />
        <div className="flex items-center gap-3 sm:pt-6">
          <Toggle checked={active} onChange={setActive} label={t('banners.form.active')} />
          <span className="text-sm font-semibold text-ink-muted">
            {active ? t('banners.status.active') : t('banners.status.inactive')}
          </span>
        </div>
      </div>
    </form>
  )
}
