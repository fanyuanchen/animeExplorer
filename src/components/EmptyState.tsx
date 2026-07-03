interface EmptyStateProps {
  hasActiveFilters: boolean
  onClear: () => void
}

export function EmptyState({
  hasActiveFilters,
  onClear,
}: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-6 py-12 text-center">
      <h2 className="text-lg font-bold">No anime found</h2>
      <p className="mt-2 text-sm text-zinc-500">
        Try another title or adjust your filters.
      </p>
      {hasActiveFilters ? (
        <button
          className="mt-5 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
          type="button"
          onClick={onClear}
        >
          Clear filters
        </button>
      ) : null}
    </div>
  )
}
