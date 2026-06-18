import { Check, X, Eye, Image as ImageIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { Avatar } from '@/components/ui/Avatar'
import type { ApplicationItem } from '../types'

/** One application in the review queue: profile · about · portfolio + actions. */
export function ApplicationCard({ application }: { application: ApplicationItem }) {
  const { t } = useTranslation('superAdmin')
  return (
    <Card className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-3">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <Avatar name={application.applicantName} className="size-12 bg-primary/15 text-primary" />
          <div className="min-w-0">
            <p className="text-lg font-bold text-ink">{application.applicantName}</p>
            <p className="truncate text-sm text-ink-muted">{application.email}</p>
          </div>
        </div>
        <div className="space-y-3 rounded-2xl bg-blush p-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">{t('applications.proposedStore')}</p>
            <p className="font-semibold text-ink">{application.storeName}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">{t('applications.category')}</p>
            <StatusBadge tone="success" className="mt-1">
              {application.category}
            </StatusBadge>
          </div>
        </div>
      </div>

      <div className="lg:border-s lg:border-line-soft lg:ps-6">
        <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">{t('applications.aboutMaker')}</p>
        <p className="mt-2 italic text-ink-muted">{application.about}</p>
      </div>

      <div className="flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">{t('applications.portfolio')}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="flex size-14 items-center justify-center rounded-xl bg-blush text-ink-muted/50">
              <ImageIcon className="size-5" aria-hidden />
            </span>
            <span className="flex size-14 items-center justify-center rounded-xl bg-blush text-ink-muted/50">
              <ImageIcon className="size-5" aria-hidden />
            </span>
            <span className="flex size-14 items-center justify-center rounded-xl bg-mint/20 text-sm font-bold text-teal-ink">
              +{application.portfolioCount}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand/90"
          >
            <Check className="size-4" aria-hidden />
            {t('applications.approve')}
          </button>
          <button
            type="button"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-teal px-4 py-2.5 text-sm font-bold text-teal transition-colors hover:bg-teal/5"
          >
            <X className="size-4" aria-hidden />
            {t('applications.reject')}
          </button>
          <button
            type="button"
            aria-label={t('applications.view')}
            className="flex size-11 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:bg-blush"
          >
            <Eye className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </Card>
  )
}
