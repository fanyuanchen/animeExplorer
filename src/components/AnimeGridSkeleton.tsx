const skeletonItems = Array.from({ length: 8 }, (_, index) => index)

export function AnimeGridSkeleton() {
  return (
    <div
      className="grid grid-cols-1 gap-x-8 gap-y-10 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
      role="status"
      aria-label="Loading anime"
    >
      {skeletonItems.map((item) => (
        <div className="animate-pulse" key={item}>
          <div className="aspect-[2/3] rounded-lg bg-zinc-200" />
          <div className="mt-3 h-5 w-4/5 rounded bg-zinc-200" />
          <div className="mt-3 h-4 w-3/5 rounded bg-zinc-200" />
          <div className="mt-3 h-6 w-24 rounded bg-zinc-200" />
          <div className="mt-2 flex gap-2">
            <div className="h-6 w-14 rounded bg-zinc-200" />
            <div className="h-6 w-16 rounded bg-zinc-200" />
          </div>
        </div>
      ))}
      <span className="sr-only">Loading anime…</span>
    </div>
  )
}
