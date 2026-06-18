import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface Column<T> {
  key: string
  header: ReactNode
  render: (row: T) => ReactNode
  align?: 'start' | 'center' | 'end'
  /** Extra classes for the cell (`td`). */
  className?: string
  /** Extra classes for the header cell (`th`). */
  headerClassName?: string
}

interface DataTableProps<T> {
  columns: Column<T>[]
  rows: T[]
  getRowId: (row: T) => string
  /** Rendered (spanning all columns) when there are no rows. */
  empty?: ReactNode
  minWidthClassName?: string
  /** Extra per-row classes (e.g. to dim inactive rows). */
  rowClassName?: (row: T) => string
}

const ALIGN = { start: 'text-start', center: 'text-center', end: 'text-end' } as const

/** Generic, column-driven table shared across the management screens. */
export function DataTable<T>({
  columns,
  rows,
  getRowId,
  empty,
  minWidthClassName = 'min-w-[760px]',
  rowClassName,
}: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto">
      <table className={cn('w-full', minWidthClassName)}>
        <thead>
          <tr className="bg-blush/50">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cn(
                  'px-6 py-4 text-xs font-semibold uppercase tracking-wider text-ink-muted',
                  ALIGN[col.align ?? 'start'],
                  col.headerClassName,
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>{empty}</td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={getRowId(row)} className={cn('border-t border-line-soft/60', rowClassName?.(row))}>
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cn('px-6 py-4 align-middle text-ink', ALIGN[col.align ?? 'start'], col.className)}
                  >
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
