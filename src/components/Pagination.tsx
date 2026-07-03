interface PaginationProps {
  currentPage: number
  hasNextPage: boolean
  lastPage: number
  onPageChange: (page: number) => void
}

const buttonClassName =
  'min-w-28 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:cursor-not-allowed disabled:border-zinc-200 disabled:bg-zinc-100 disabled:text-zinc-400'

export function Pagination({
  currentPage,
  hasNextPage,
  lastPage,
  onPageChange,
}: PaginationProps) {
  return (
    <nav
      className="mt-14 flex flex-wrap items-center justify-center gap-3"
      aria-label="Anime list pagination"
    >
      <button
        className={`${buttonClassName} border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100`}
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Previous
      </button>

      <span className="inline-flex min-h-10 items-center rounded-lg border border-violet-600 bg-white px-4 text-sm font-bold text-violet-700">
        {currentPage}
      </span>

      <span className="px-1 text-sm text-zinc-500">of {lastPage}</span>

      <button
        className={`${buttonClassName} border-violet-700 bg-violet-700 text-white hover:border-violet-800 hover:bg-violet-800`}
        type="button"
        disabled={!hasNextPage}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </button>
    </nav>
  )
}
