import { useMemo, useRef, useState } from 'react'
import { Plus, Trash2, X, Check, Image as ImageIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface OptionValue {
  id: string
  name: string
  hex?: string
}
interface ProductOption {
  id: string
  name: string
  isColor: boolean
  values: OptionValue[]
}

// Seed mirrors Figma 3:5145 so the generated table is populated for review.
const SEED: ProductOption[] = [
  {
    id: 'opt-color',
    name: 'Color',
    isColor: true,
    values: [
      { id: 'c-cream', name: 'Cream', hex: '#f5f5dc' },
      { id: 'c-umber', name: 'Umber', hex: '#634433' },
      { id: 'c-sage', name: 'Sage', hex: '#9c9f84' },
    ],
  },
  {
    id: 'opt-size',
    name: 'Size',
    isColor: false,
    values: [
      { id: 's-s', name: 'Small' },
      { id: 's-m', name: 'Medium' },
      { id: 's-l', name: 'Large' },
    ],
  },
]

/**
 * Provider-defined option types → cartesian SKU table (Figma 3:5145).
 * Self-contained for the UI phase; on integration, lift this state into the
 * product form's submit handler (each generated row = one `product_variants` row).
 */
export function VariantBuilder() {
  const { t } = useTranslation('provider')
  const [options, setOptions] = useState<ProductOption[]>(SEED)
  const [skuData, setSkuData] = useState<Record<string, { price: string; stock: string }>>({})
  const seq = useRef(0)
  const uid = (p: string) => `${p}-${(seq.current += 1)}`

  const combos = useMemo(() => {
    const withValues = options.filter((o) => o.values.length > 0)
    if (withValues.length === 0) return []
    return withValues.reduce<Array<{ key: string; label: string }>>(
      (acc, option) =>
        acc.flatMap((combo) =>
          option.values.map((v) => ({
            key: combo.key ? `${combo.key}__${v.id}` : v.id,
            label: combo.label ? `${combo.label} / ${v.name}` : v.name,
          })),
        ),
      [{ key: '', label: '' }],
    )
  }, [options])

  const patchOption = (id: string, patch: Partial<ProductOption>) =>
    setOptions((prev) => prev.map((o) => (o.id === id ? { ...o, ...patch } : o)))
  const patchValue = (optId: string, valId: string, patch: Partial<OptionValue>) =>
    setOptions((prev) =>
      prev.map((o) =>
        o.id === optId ? { ...o, values: o.values.map((v) => (v.id === valId ? { ...v, ...patch } : v)) } : o,
      ),
    )

  return (
    <div className="flex flex-col gap-6">
      {/* Option types */}
      <div className="rounded-panel border border-line-soft bg-surface p-6 shadow-card-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-ink">{t('productForm.variants.optionsTitle')}</h3>
          <button
            type="button"
            onClick={() => setOptions((prev) => [...prev, { id: uid('opt'), name: '', isColor: false, values: [] }])}
            className="inline-flex items-center gap-1 text-sm font-bold text-teal hover:underline"
          >
            <Plus className="size-4" aria-hidden />
            {t('productForm.variants.addOptionType')}
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-4">
          {options.map((option, i) => (
            <div key={option.id} className="rounded-2xl border border-line-soft p-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  {t('productForm.variants.optionLabel', { n: i + 1 })}
                </span>
                <input
                  value={option.name}
                  onChange={(e) => patchOption(option.id, { name: e.target.value })}
                  placeholder={t('productForm.variants.optionNamePlaceholder')}
                  aria-label={t('productForm.variants.optionNamePlaceholder')}
                  className="min-w-0 flex-1 rounded-input border border-line bg-field px-3 py-2 text-sm text-ink outline-none focus:border-brand"
                />
                <label className="flex items-center gap-2 text-xs font-semibold text-ink-muted">
                  <input type="checkbox" checked={option.isColor} onChange={(e) => patchOption(option.id, { isColor: e.target.checked })} className="accent-brand" />
                  {t('productForm.variants.colorOption')}
                </label>
                <button
                  type="button"
                  aria-label={t('productForm.variants.removeOption')}
                  onClick={() => setOptions((prev) => prev.filter((o) => o.id !== option.id))}
                  className="flex size-8 items-center justify-center rounded-full text-brand hover:bg-blush"
                >
                  <Trash2 className="size-4" aria-hidden />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                {option.values.map((value) => (
                  <span key={value.id} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-blush py-1 ps-2 pe-1">
                    {option.isColor && (
                      <input
                        type="color"
                        value={value.hex ?? '#cccccc'}
                        onChange={(e) => patchValue(option.id, value.id, { hex: e.target.value })}
                        aria-label={t('productForm.variants.colorSwatch')}
                        className="size-5 shrink-0 cursor-pointer rounded-full border-0 bg-transparent p-0"
                      />
                    )}
                    <input
                      value={value.name}
                      onChange={(e) => patchValue(option.id, value.id, { name: e.target.value })}
                      placeholder={t('productForm.variants.valuePlaceholder')}
                      aria-label={t('productForm.variants.valuePlaceholder')}
                      className="w-20 bg-transparent text-sm font-semibold text-ink outline-none"
                    />
                    <button
                      type="button"
                      aria-label={t('productForm.variants.removeValue')}
                      onClick={() => patchOption(option.id, { values: option.values.filter((v) => v.id !== value.id) })}
                      className="flex size-5 items-center justify-center rounded-full text-ink-muted hover:bg-line-soft hover:text-brand"
                    >
                      <X className="size-3" aria-hidden />
                    </button>
                  </span>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    patchOption(option.id, {
                      values: [...option.values, { id: uid('val'), name: '', hex: option.isColor ? '#cccccc' : undefined }],
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-sm font-bold text-brand hover:underline"
                >
                  <Plus className="size-3.5" aria-hidden />
                  {t('productForm.variants.addValue')}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Generated variants */}
      <div className="overflow-hidden rounded-panel border border-line-soft bg-surface shadow-card-sm">
        <h3 className="border-b border-line-soft px-6 py-4 text-lg font-bold text-ink">
          {t('productForm.variants.generatedTitle')}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="bg-blush/50 text-start text-xs font-semibold uppercase tracking-wider text-ink-muted">
                <th scope="col" className="px-6 py-3 text-start">{t('productForm.variants.cols.media')}</th>
                <th scope="col" className="px-6 py-3 text-start">{t('productForm.variants.cols.variant')}</th>
                <th scope="col" className="px-6 py-3 text-start">{t('productForm.variants.cols.price')}</th>
                <th scope="col" className="px-6 py-3 text-start">{t('productForm.variants.cols.stock')}</th>
                <th scope="col" className="px-6 py-3 text-start">{t('productForm.variants.cols.status')}</th>
              </tr>
            </thead>
            <tbody>
              {combos.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-sm text-ink-muted">
                    {t('productForm.variants.empty')}
                  </td>
                </tr>
              ) : (
                combos.map((combo) => (
                  <tr key={combo.key} className="border-t border-line-soft/60">
                    <td className="px-6 py-3">
                      <span className="flex size-11 items-center justify-center rounded-xl bg-blush text-ink-muted/50">
                        <ImageIcon className="size-4" aria-hidden />
                      </span>
                    </td>
                    <td className="px-6 py-3 font-semibold text-ink">{combo.label}</td>
                    <td className="px-6 py-3">
                      <input
                        type="number"
                        min={0}
                        value={skuData[combo.key]?.price ?? ''}
                        onChange={(e) => setSkuData((d) => ({ ...d, [combo.key]: { price: e.target.value, stock: d[combo.key]?.stock ?? '' } }))}
                        placeholder="0.00"
                        aria-label={t('productForm.variants.cols.price')}
                        className="w-24 rounded-input border border-line bg-field px-3 py-1.5 text-sm text-ink outline-none focus:border-brand"
                      />
                    </td>
                    <td className="px-6 py-3">
                      <input
                        type="number"
                        min={0}
                        value={skuData[combo.key]?.stock ?? ''}
                        onChange={(e) => setSkuData((d) => ({ ...d, [combo.key]: { stock: e.target.value, price: d[combo.key]?.price ?? '' } }))}
                        placeholder="0"
                        aria-label={t('productForm.variants.cols.stock')}
                        className="w-20 rounded-input border border-line bg-field px-3 py-1.5 text-sm text-ink outline-none focus:border-brand"
                      />
                    </td>
                    <td className="px-6 py-3">
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-teal-ink">
                        <Check className="size-4" aria-hidden />
                        {t('productForm.variants.active')}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
