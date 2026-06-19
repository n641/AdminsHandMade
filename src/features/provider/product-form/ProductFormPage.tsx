import { useState, type ReactNode } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Check, Info, Package, Tags, Image as ImageIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { InputField } from '@/components/ui/InputField'
import { TextareaField } from '@/components/ui/TextareaField'
import { Select } from '@/components/ui/Select'
import { SegmentedTabs } from '@/components/ui/SegmentedTabs'
import { ImageUploadField } from '@/components/ui/ImageUploadField'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { VariantBuilder } from './components/VariantBuilder'

const CATEGORY_VALUES = ['ceramics', 'textiles', 'accessories', 'jewelry', 'home_decor']

export function ProductFormPage() {
  const { t } = useTranslation('provider')
  const navigate = useNavigate()
  const { productId } = useParams()
  const isEdit = Boolean(productId)

  const [productType, setProductType] = useState('simple')
  const [stock, setStock] = useState(1)

  const categoryOptions = CATEGORY_VALUES.map((value) => ({ value, label: t(`productForm.categories.${value}`) }))

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // INTEGRATION SEAM: create/update product (+ product_variants for variant type), then redirect.
    navigate('/provider/products')
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6 pb-24">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-ink">{isEdit ? t('productForm.editTitle') : t('productForm.addTitle')}</h1>
        <p className="text-ink-muted">{t('productForm.subtitle')}</p>
      </div>

      {/* Basic information */}
      <Section icon={<Info className="size-5" aria-hidden />} title={t('productForm.sections.basic')}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <InputField label={t('productForm.fields.titleEn')} placeholder={t('productForm.placeholders.titleEn')} />
          <InputField label={t('productForm.fields.titleAr')} dir="rtl" placeholder={t('productForm.placeholders.titleAr')} />
          <TextareaField label={t('productForm.fields.descEn')} placeholder={t('productForm.placeholders.descEn')} />
          <TextareaField label={t('productForm.fields.descAr')} dir="rtl" placeholder={t('productForm.placeholders.descAr')} />
        </div>
      </Section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Classification */}
        <Section icon={<Tags className="size-5" aria-hidden />} title={t('productForm.sections.classification')} className="lg:col-span-1">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="category" className="px-2 text-sm font-semibold text-ink-muted">{t('productForm.fields.category')}</label>
              <Select id="category" label={t('productForm.fields.category')} options={categoryOptions} placeholder={t('productForm.placeholders.category')} className="w-full" selectClassName="rounded-input bg-field py-[10px]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="px-2 text-sm font-semibold text-ink-muted">{t('productForm.fields.type')}</span>
              <SegmentedTabs
                value={productType}
                onChange={setProductType}
                items={[
                  { value: 'simple', label: t('productForm.type.simple') },
                  { value: 'variant', label: t('productForm.type.variant') },
                ]}
              />
            </div>
          </div>
        </Section>

        {/* Media */}
        <Section icon={<ImageIcon className="size-5" aria-hidden />} title={t('productForm.sections.media')} className="lg:col-span-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <ImageUploadField label={t('productForm.fields.mainImage')} hint={t('productForm.mediaHint')} className="sm:col-span-1" />
            <div className="grid grid-cols-2 gap-3 sm:col-span-2">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="flex aspect-square items-center justify-center rounded-input border-2 border-dashed border-line bg-field text-ink-muted/40">
                  <ImageIcon className="size-5" aria-hidden />
                </span>
              ))}
            </div>
          </div>
        </Section>
      </div>

      {/* Pricing & stock (simple) OR variant builder */}
      {productType === 'simple' ? (
        <Section icon={<Package className="size-5" aria-hidden />} title={t('productForm.sections.pricing')}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InputField
              label={t('productForm.fields.price')}
              type="number"
              min={0}
              placeholder="0.00"
              endAdornment={<span className="text-sm font-semibold text-ink-muted">{t('productForm.egp')}</span>}
            />
            <div className="flex flex-col gap-1">
              <span className="px-2 text-sm font-semibold text-ink-muted">{t('productForm.fields.stock')}</span>
              <QuantityStepper
                value={stock}
                onChange={setStock}
                label={t('productForm.fields.stock')}
                decreaseLabel={t('productForm.stepper.decrease')}
                increaseLabel={t('productForm.stepper.increase')}
              />
            </div>
          </div>
        </Section>
      ) : (
        <VariantBuilder />
      )}

      {/* Sticky action bar */}
      <div className="sticky bottom-4 z-10 mt-2 flex flex-wrap items-center justify-between gap-3 rounded-full border border-line-soft bg-surface/95 px-5 py-3 shadow-card backdrop-blur">
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          <Info className="size-4" aria-hidden />
          {t('productForm.autosaved')}
        </span>
        <div className="flex items-center gap-3">
          <Link to="/provider/products" className="text-sm font-semibold text-ink-muted hover:text-brand">
            {t('productForm.cancel')}
          </Link>
          <Button type="submit" variant="brand" className="w-auto gap-2 px-6 text-base">
            <Check className="size-4" aria-hidden />
            {t('productForm.save')}
          </Button>
        </div>
      </div>
    </form>
  )
}

function Section({
  icon,
  title,
  children,
  className,
}: {
  icon: ReactNode
  title: string
  children: ReactNode
  className?: string
}) {
  return (
    <Card className={className ? `p-6 ${className}` : 'p-6'}>
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-ink">
        <span className="flex size-9 items-center justify-center rounded-xl bg-blush text-brand">{icon}</span>
        {title}
      </h2>
      {children}
    </Card>
  )
}
