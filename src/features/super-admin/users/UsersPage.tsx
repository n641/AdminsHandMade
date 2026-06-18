import { UserPlus, Users, Store, BadgeCheck, Ban, Filter, MoreVertical, TrendingUp } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { KpiCard } from '@/components/ui/KpiCard'
import { DataTable, type Column } from '@/components/ui/DataTable'
import { StatusBadge, type BadgeTone } from '@/components/ui/StatusBadge'
import { SearchInput } from '@/components/ui/SearchInput'
import { Select } from '@/components/ui/Select'
import { Avatar } from '@/components/ui/Avatar'
import { Pagination } from '@/components/ui/Pagination'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/ui/PageHeader'
import { PageSkeleton } from '@/components/ui/PageSkeleton'
import { ErrorState } from '@/components/ui/ErrorState'
import { formatDate, formatNumber } from '@/lib/format'
import { useUsers } from './hooks/useUsers'
import type { UserRole, UserRow, UserStatus } from './types'

const ROLE_TONE: Record<UserRole, BadgeTone> = { provider: 'success', buyer: 'danger', superadmin: 'warning' }
const STATUS_TONE: Record<UserStatus, BadgeTone> = { active: 'success', suspended: 'danger' }

export function UsersPage() {
  const { t, i18n } = useTranslation('superAdmin')
  const { data, isPending, isError, refetch } = useUsers()

  if (isPending) return <PageSkeleton stats={4} />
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

  const n = (v: number) => formatNumber(v, i18n.language)

  const roleOptions = [
    { value: '', label: t('users.filters.allRoles') },
    ...(['provider', 'buyer', 'superadmin'] as UserRole[]).map((r) => ({ value: r, label: t(`users.roles.${r}`) })),
  ]
  const statusOptions = [
    { value: '', label: t('users.filters.anyStatus') },
    ...(['active', 'suspended'] as UserStatus[]).map((s) => ({ value: s, label: t(`users.status.${s}`) })),
  ]

  const columns: Column<UserRow>[] = [
    {
      key: 'user',
      header: t('users.cols.user'),
      render: (u) => (
        <span className="flex items-center gap-3">
          <Avatar name={u.name} src={u.avatarUrl} className="bg-primary/15 text-primary" />
          <span className="font-semibold text-ink">{u.name}</span>
        </span>
      ),
    },
    { key: 'email', header: t('users.cols.email'), render: (u) => <span className="text-ink-muted">{u.email}</span> },
    {
      key: 'role',
      header: t('users.cols.role'),
      render: (u) => <StatusBadge tone={ROLE_TONE[u.role]}>{t(`users.roles.${u.role}`)}</StatusBadge>,
    },
    {
      key: 'status',
      header: t('users.cols.status'),
      render: (u) => (
        <StatusBadge tone={STATUS_TONE[u.status]}>
          <span className="me-1.5 inline-block size-1.5 rounded-full bg-current" aria-hidden />
          {t(`users.status.${u.status}`)}
        </StatusBadge>
      ),
    },
    { key: 'joined', header: t('users.cols.joined'), render: (u) => formatDate(u.joinedAt, i18n.language) },
    {
      key: 'actions',
      header: t('users.cols.actions'),
      align: 'end',
      render: (u) => (
        <button
          type="button"
          aria-label={t('users.actions.menu', { name: u.name })}
          className="flex size-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-blush"
        >
          <MoreVertical className="size-4" aria-hidden />
        </button>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={t('users.title')}
        subtitle={t('users.subtitle')}
        action={
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-button transition-colors hover:bg-brand/90"
          >
            <UserPlus className="size-4" aria-hidden />
            {t('users.inviteAdmin')}
          </button>
        }
      />

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4" aria-label={t('users.statsLabel')}>
        <KpiCard icon={<Users className="size-5" aria-hidden />} iconClassName="bg-primary/20 text-primary" label={t('users.stats.total')} value={n(data.stats.totalUsers)} hint={{ icon: <TrendingUp className="size-3.5" aria-hidden />, text: t('users.stats.totalTrend', { pct: data.stats.totalUsersChangePct }), tone: 'positive' }} />
        <KpiCard icon={<Store className="size-5" aria-hidden />} iconClassName="bg-mint/30 text-teal-ink" label={t('users.stats.activeProviders')} value={n(data.stats.activeProviders)} />
        <KpiCard icon={<BadgeCheck className="size-5" aria-hidden />} iconClassName="bg-warning/20 text-warning-ink" label={t('users.stats.verifiedBuyers')} value={n(data.stats.verifiedBuyers)} hint={{ text: t('users.stats.retention', { pct: data.stats.retentionRate }), tone: 'positive' }} />
        <KpiCard icon={<Ban className="size-5" aria-hidden />} iconClassName="bg-danger-surface text-urgent" label={t('users.stats.suspended')} value={n(data.stats.suspendedAccounts)} hint={{ text: t('users.stats.requiresReview'), tone: 'danger' }} />
      </section>

      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-line-soft p-4">
          <SearchInput label={t('users.filters.search')} placeholder={t('users.filters.searchPlaceholder')} className="min-w-[220px] flex-1" />
          <Select label={t('users.filters.roleLabel')} options={roleOptions} defaultValue="" className="w-40" />
          <Select label={t('users.filters.statusLabel')} options={statusOptions} defaultValue="" className="w-40" />
          <button type="button" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink-muted transition-colors hover:bg-blush">
            <Filter className="size-4" aria-hidden />
            {t('users.filters.more')}
          </button>
        </div>

        <DataTable
          columns={columns}
          rows={data.users}
          getRowId={(u) => u.id}
          rowClassName={(u) => (u.status === 'suspended' ? 'opacity-60' : '')}
          empty={<EmptyState title={t('users.empty.title')} description={t('users.empty.description')} />}
        />

        <Pagination
          summary={t('users.pagination', { from: 1, to: data.users.length, total: n(data.totalCount) })}
          totalPages={Math.ceil(data.totalCount / 10)}
          current={1}
          prevLabel={t('common.prev')}
          nextLabel={t('common.next')}
        />
      </Card>
    </div>
  )
}
