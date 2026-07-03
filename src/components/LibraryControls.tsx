import type { AnimeStatus } from '../api/anime'
import type { Genre } from '../types/genre'

interface LibraryControlsProps {
  genreId: string
  genres: Genre[]
  onGenreChange: (genreId: string) => void
  onQueryChange: (query: string) => void
  onStatusChange: (status: AnimeStatus) => void
  query: string
  status: AnimeStatus
}

const controlClassName =
  'min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 outline-none transition focus:border-violet-600 focus:ring-3 focus:ring-violet-100'

export function LibraryControls({
  genreId,
  genres,
  onGenreChange,
  onQueryChange,
  onStatusChange,
  query,
  status,
}: LibraryControlsProps) {
  return (
    <div className="mb-10 grid gap-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
      <label className="grid gap-2">
        <span className="text-sm font-semibold text-zinc-700">Search</span>
        <input
          className={controlClassName}
          type="search"
          autoComplete="off"
          placeholder="Search by title…"
          value={query}
          onChange={(event) => onQueryChange(event.currentTarget.value)}
        />
      </label>

      <label className="grid gap-2">
        <span className="text-sm font-semibold text-zinc-700">Status</span>
        <select
          className={controlClassName}
          value={status}
          onChange={(event) =>
            onStatusChange(event.currentTarget.value as AnimeStatus)
          }
        >
          <option value="">All</option>
          <option value="airing">Airing</option>
          <option value="complete">Finished Airing</option>
          <option value="upcoming">Upcoming</option>
        </select>
      </label>

      <label className="grid gap-2 md:col-span-2 lg:col-span-1">
        <span className="text-sm font-semibold text-zinc-700">Genre</span>
        <select
          className={controlClassName}
          disabled={genres.length === 0}
          value={genreId}
          onChange={(event) => onGenreChange(event.currentTarget.value)}
        >
          <option value="">All genres</option>
          {genres.map((genre) => (
            <option key={genre.mal_id} value={genre.mal_id}>
              {genre.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
