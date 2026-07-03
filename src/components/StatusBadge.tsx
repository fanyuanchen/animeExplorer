interface StatusBadgeProps {
  status: string | null
}

const statusStyles = {
  airing: 'border-blue-200 bg-blue-50 text-blue-700',
  finished: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  upcoming: 'border-zinc-300 bg-zinc-100 text-zinc-700',
  default: 'border-violet-200 bg-violet-50 text-violet-700',
} as const

function getStatusPresentation(status: string | null) {
  switch (status) {
    case 'Currently Airing':
      return { label: 'Airing', className: statusStyles.airing }
    case 'Finished Airing':
      return { label: status, className: statusStyles.finished }
    case 'Not yet aired':
      return { label: status, className: statusStyles.upcoming }
    default:
      return {
        label: status ?? 'Status unknown',
        className: statusStyles.default,
      }
  }
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const presentation = getStatusPresentation(status)

  return (
    <span
      className={`inline-flex w-fit rounded-md border px-2 py-1 text-xs font-semibold ${presentation.className}`}
    >
      {presentation.label}
    </span>
  )
}
