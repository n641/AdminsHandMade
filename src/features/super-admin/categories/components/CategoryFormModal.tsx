import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { InputField } from '@/components/ui/InputField'
import { ImageUploadField } from '@/components/ui/ImageUploadField'
import { Toggle } from '@/components/ui/Toggle'
import type { CategoryRow } from '../types'

interface CategoryFormModalProps {
  open: boolean
  onClose: () => void
  /** When set, the modal edits this category; otherwise it creates a new one. */
  category?: CategoryRow | null
}

export function CategoryFormModal({ open, onClose, category }: CategoryFormModalProps) {
  const { t } = useTranslation('superAdmin')
  const isEdit = Boolean(category)
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? t('categories.form.editTitle') : t('categories.form.addTitle')}
      closeLabel={t('common.close')}
      footer={
        <>
          <Button type="button" onClick={onClose} className="w-auto bg-blush px-6 text-ink-muted shadow-none hover:bg-line-soft">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="category-form" variant="brand" className="w-auto px-6">
            {isEdit ? t('common.save') : t('categories.form.create')}
          </Button>
        </>
      }
    >
      {/* Remounts per open (Modal renders children only when open), so fields seed from props. */}
      <CategoryForm key={category?.id ?? 'new'} category={category} onClose={onClose} />
    </Modal>
  )
}

function CategoryForm({ category, onClose }: { category?: CategoryRow | null; onClose: () => void }) {
  const { t } = useTranslation('superAdmin')
  const [nameEn, setNameEn] = useState(category?.nameEn ?? '')
  const [nameAr, setNameAr] = useState(category?.nameAr ?? '')
  const [sortOrder, setSortOrder] = useState(category ? String(category.sortOrder) : '')
  const [active, setActive] = useState(category ? category.status === 'active' : true)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    // INTEGRATION SEAM: create/update the category, then close.
    onClose()
  }

  return (
    <form id="category-form" onSubmit={onSubmit} className="flex flex-col gap-4">
      <InputField label={t('categories.form.nameEn')} value={nameEn} onChange={(e) => setNameEn(e.target.value)} placeholder={t('categories.form.nameEnPlaceholder')} />
      <InputField label={t('categories.form.nameAr')} value={nameAr} dir="rtl" onChange={(e) => setNameAr(e.target.value)} placeholder={t('categories.form.nameArPlaceholder')} />
      <ImageUploadField label={t('categories.form.image')} hint={t('categories.form.imageHint')} previewUrl={category?.imageUrl ?? undefined} />
      <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
        <InputField label={t('categories.form.sortOrder')} type="number" min={1} value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} placeholder="1" />
        <div className="flex items-center gap-3 sm:pt-6">
          <Toggle checked={active} onChange={setActive} label={t('categories.form.active')} />
          <span className="text-sm font-semibold text-ink-muted">
            {active ? t('categories.status.active') : t('categories.status.draft')}
          </span>
        </div>
      </div>
    </form>
  )
}
