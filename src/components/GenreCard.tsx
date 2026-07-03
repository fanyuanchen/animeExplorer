import { Link } from 'react-router-dom'
import { ROUTES } from '../routes'
import type { Genre } from '../types/genre'

interface GenreCardProps {
  genre: Genre
}

const countFormatter = new Intl.NumberFormat('en-US')

export function GenreCard({ genre }: GenreCardProps) {
  return (
    <li>
      <Link
        className="group flex min-h-32 flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
        to={{
          pathname: ROUTES.library,
          search: `?genre=${genre.mal_id}`,
        }}
        aria-label={`Browse ${genre.name}, ${countFormatter.format(genre.count)} anime`}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-lg font-bold leading-6 text-zinc-950 transition-colors group-hover:text-violet-700">
            {genre.name}
          </h2>
          <svg
            className="mt-0.5 size-5 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-violet-700"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="m7.5 5 5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <p className="mt-5 text-sm font-medium text-zinc-500">
          {countFormatter.format(genre.count)} anime
        </p>
      </Link>
    </li>
  )
}
