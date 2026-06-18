/** Generic loading placeholder for stat + table screens. */
export function PageSkeleton({ stats = 4 }: { stats?: number }) {
  return (
    <div className="flex animate-pulse flex-col gap-8" aria-hidden>
      <div className="h-10 w-72 rounded-lg bg-blush" />
      <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {Array.from({ length: stats }).map((_, i) => (
          <div key={i} className="h-32 rounded-tile bg-blush" />
        ))}
      </div>
      <div className="h-96 rounded-panel bg-blush" />
    </div>
  )
}
