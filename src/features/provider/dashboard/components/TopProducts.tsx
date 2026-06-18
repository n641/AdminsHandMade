import { Image as ImageIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'
import { Card } from '@/components/ui/Card'
import { formatNumber } from '@/lib/format'
import type { TopProduct } from '../types'

/** "Top Products" side card (Figma 3:4285). */
export function TopProducts({ products, className }: { products: TopProduct[]; className?: string }) {
  const { t, i18n } = useTranslation('provider')
  return (
    <Card className={cn('flex flex-col gap-6 p-6', className)}>
      <h3 className="text-xl font-semibold text-ink">{t('dashboard.topProducts')}</h3>
      <ul className="flex flex-1 flex-col gap-4">
        {products.map((product) => (
          <li key={product.id} className="flex items-center gap-4">
            <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-blush text-ink-muted/50">
              {product.imageUrl ? (
                <img src={product.imageUrl} alt="" className="size-full object-cover" />
              ) : (
                <ImageIcon className="size-5" aria-hidden />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-ink">{product.name}</p>
              <p className="text-xs font-bold text-ink-muted">
                {t('dashboard.salesCount', { n: formatNumber(product.salesCount, i18n.language) })}
              </p>
            </div>
            <span className="shrink-0 text-sm font-bold text-brand">
              {t('dashboard.price', { amount: formatNumber(product.price, i18n.language) })}
            </span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="rounded-full border border-brand py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand/5"
      >
        {t('dashboard.viewAllInventory')}
      </button>
    </Card>
  )
}
