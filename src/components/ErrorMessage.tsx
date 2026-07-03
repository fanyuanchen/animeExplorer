interface ErrorMessageProps {
  message: string
  onRetry: () => void
  title?: string
}

export function ErrorMessage({
  message,
  onRetry,
  title = 'Unable to load anime',
}: ErrorMessageProps) {
  return (
    <div
      className="fixed top-4 right-4 z-50 w-[min(24rem,calc(100%-2rem))] rounded-xl border border-red-200 bg-white p-4 shadow-xl"
      role="alert"
      aria-live="assertive"
    >
      <div className="flex gap-3">
        <svg
          className="mt-0.5 size-5 shrink-0 text-red-600"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm1 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm0-7a1 1 0 1 0-2 0v4a1 1 0 1 0 2 0V6Z"
            clipRule="evenodd"
          />
        </svg>

        <div className="min-w-0 flex-1">
          <h2 className="font-bold text-zinc-950">{title}</h2>
          <p className="mt-1 text-sm text-zinc-600">{message}</p>
          <button
            className="mt-3 rounded-lg bg-red-700 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
            type="button"
            onClick={onRetry}
          >
            Try again
          </button>
        </div>
      </div>
    </div>
  )
}
