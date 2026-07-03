export function LoadingSpinner() {
  return (
    <div
      className="flex min-h-[60vh] items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <div className="size-11 animate-spin rounded-full border-4 border-zinc-200 border-t-violet-700 motion-reduce:animate-none" />
      <span className="sr-only">Loading anime…</span>
    </div>
  )
}
