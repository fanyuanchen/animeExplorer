import { useState } from 'react'
import type { AnimeDetail as AnimeDetailData } from '../types/anime'
import { StatusBadge } from './StatusBadge'

interface AnimeDetailProps {
  anime: AnimeDetailData
}

interface DetailStatProps {
  label: string
  value: string
}

interface TagListProps {
  label: string
  items: Array<{ mal_id: number; name: string }>
}

const scoreFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 2,
})

function DetailStat({ label, value }: DetailStatProps) {
  return (
    <div>
      <dt className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-lg font-bold text-zinc-950">{value}</dd>
    </div>
  )
}

function TagList({ items, label }: TagListProps) {
  return (
    <div>
      <dt className="text-sm font-semibold text-zinc-950">{label}</dt>
      <dd className="mt-2">
        {items.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {items.map((item) => (
              <li
                className="rounded-md border border-zinc-300 bg-white px-2.5 py-1 text-sm font-medium text-zinc-700"
                key={item.mal_id}
              >
                {item.name}
              </li>
            ))}
          </ul>
        ) : (
          <span className="text-zinc-500">—</span>
        )}
      </dd>
    </div>
  )
}

function CoverPlaceholder() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 border border-dashed border-zinc-300 bg-zinc-100 px-6 text-center text-zinc-400">
      <svg
        className="size-16"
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
      <span className="font-medium">No cover available</span>
    </div>
  )
}

function formatScore(score: number | null) {
  return score === null ? '—' : `${scoreFormatter.format(score)} / 10`
}

function formatRank(value: number | null) {
  return value === null ? '—' : `#${value.toLocaleString('en-US')}`
}

function formatSeason(season: string | null) {
  if (!season) {
    return '—'
  }

  return `${season.charAt(0).toUpperCase()}${season.slice(1)}`
}

function formatEpisodes(episodes: number | null) {
  if (episodes === null) {
    return 'Ongoing'
  }

  return `${episodes} ${episodes === 1 ? 'episode' : 'episodes'}`
}

export function AnimeDetail({ anime }: AnimeDetailProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const title = anime.title_english?.trim() || anime.title
  const coverUrl = anime.images.jpg.large_image_url
  const synopsis = anime.synopsis?.trim() || 'No synopsis available.'

  return (
    <article className="grid items-start gap-10 lg:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)] lg:gap-14">
      <div className="mx-auto w-full max-w-sm lg:mx-0">
        <div className="aspect-[2/3] overflow-hidden rounded-xl bg-zinc-100 shadow-lg ring-1 ring-zinc-200">
          {coverUrl && !imageFailed ? (
            <img
              className="h-full w-full object-cover"
              src={coverUrl}
              alt={`${title} cover`}
              decoding="async"
              loading="eager"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <CoverPlaceholder />
          )}
        </div>
      </div>

      <div className="min-w-0">
        <h1 className="text-4xl font-bold tracking-[-0.04em] text-zinc-950 sm:text-5xl">
          {title}
        </h1>

        <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-zinc-200 py-6 sm:grid-cols-3">
          <DetailStat label="Score" value={formatScore(anime.score)} />
          <DetailStat label="Rank" value={formatRank(anime.rank)} />
          <DetailStat
            label="Popularity"
            value={formatRank(anime.popularity)}
          />
        </dl>

        <section className="mt-8" aria-labelledby="synopsis-heading">
          <h2
            className="text-xl font-bold text-zinc-950"
            id="synopsis-heading"
          >
            Synopsis
          </h2>
          <p className="mt-3 whitespace-pre-line text-base leading-7 text-zinc-600">
            {synopsis}
          </p>
        </section>

        <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-zinc-200 pt-8 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-semibold text-zinc-950">Status</dt>
            <dd className="mt-2">
              <StatusBadge status={anime.status} />
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-zinc-950">Episodes</dt>
            <dd className="mt-2 text-zinc-600">
              {formatEpisodes(anime.episodes)}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-zinc-950">
              Year / Season
            </dt>
            <dd className="mt-2 text-zinc-600">
              {anime.year ?? '—'} / {formatSeason(anime.season)}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-zinc-950">Rating</dt>
            <dd className="mt-2 text-zinc-600">{anime.rating || '—'}</dd>
          </div>
          <TagList items={anime.genres} label="Genres" />
          <TagList items={anime.studios} label="Studios" />
        </dl>

        {anime.trailer.url ? (
          <a
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
            href={anime.trailer.url}
            target="_blank"
            rel="noreferrer"
          >
            Watch trailer
            <svg
              className="size-4"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M7 5h8v8M15 5 5 15"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        ) : null}
      </div>
    </article>
  )
}
