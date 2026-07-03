import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Anime } from '../types/anime'
import { StatusBadge } from './StatusBadge'

interface AnimeCardProps {
  anime: Anime
}

const scoreFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 2,
})

function getDisplayTitle(anime: Anime) {
  return anime.title_english?.trim() || anime.title
}

function formatScore(score: number | null) {
  return score === null || score <= 0
    ? 'Not yet rated'
    : `${scoreFormatter.format(score)} / 10`
}

function formatEpisodes(episodes: number | null) {
  if (episodes === null) {
    return 'Ongoing'
  }

  return `${episodes} ${episodes === 1 ? 'episode' : 'episodes'}`
}

function CoverPlaceholder() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 border border-dashed border-zinc-300 bg-zinc-100 px-4 text-center text-zinc-400">
      <svg
        className="size-12"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="7"
          y="9"
          width="34"
          height="30"
          rx="4"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="18" cy="20" r="4" fill="currentColor" />
        <path
          d="m11 34 9-9 6 6 5-5 6 8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-sm font-medium">No cover available</span>
    </div>
  )
}

export function AnimeCard({ anime }: AnimeCardProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const title = getDisplayTitle(anime)
  const imageUrl = anime.images.jpg.large_image_url

  return (
    <article className="group min-w-0">
      <Link
        className="block focus-visible:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
        to={`/anime/${anime.mal_id}`}
        aria-label={`View details for ${title}`}
      >
        <div className="aspect-[2/3] overflow-hidden rounded-lg bg-zinc-100 shadow-sm ring-1 ring-zinc-200 transition duration-200 group-hover:-translate-y-1 group-hover:shadow-lg">
          {imageUrl && !imageFailed ? (
            <img
              className="h-full w-full object-cover"
              src={imageUrl}
              alt={`${title} cover`}
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <CoverPlaceholder />
          )}
        </div>

        <h2 className="mt-3 line-clamp-2 text-base font-bold leading-5 text-violet-700 transition-colors group-hover:text-violet-900">
          {title}
        </h2>
      </Link>

      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-600">
        <span className="inline-flex items-center gap-1">
          <svg
            className="size-4 text-amber-400"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M9.1 2.55a1 1 0 0 1 1.8 0l1.74 3.53 3.9.57a1 1 0 0 1 .55 1.7l-2.82 2.75.67 3.88a1 1 0 0 1-1.45 1.05L10 14.2l-3.49 1.83a1 1 0 0 1-1.45-1.05l.67-3.88L2.9 8.35a1 1 0 0 1 .55-1.7l3.9-.57L9.1 2.55Z" />
          </svg>
          {formatScore(anime.score)}
        </span>
        <span aria-hidden="true">•</span>
        <span>{formatEpisodes(anime.episodes)}</span>
      </div>

      <div className="mt-2">
        <StatusBadge status={anime.status} />
      </div>

      <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Genres">
        {anime.genres.slice(0, 3).map((genre) => (
          <li
            className="rounded-md border border-zinc-300 bg-white px-2 py-1 text-xs font-medium text-zinc-700"
            key={genre.mal_id}
          >
            {genre.name}
          </li>
        ))}
      </ul>
    </article>
  )
}
