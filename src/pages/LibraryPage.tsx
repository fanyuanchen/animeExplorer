import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { AnimeStatus } from '../api/anime'
import { AnimeCard } from '../components/AnimeCard'
import { AnimeGridSkeleton } from '../components/AnimeGridSkeleton'
import { EmptyState } from '../components/EmptyState'
import { ErrorMessage } from '../components/ErrorMessage'
import { LibraryControls } from '../components/LibraryControls'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { Pagination } from '../components/Pagination'
import { useAnimeList } from '../hooks/useAnimeList'
import { useDebounce } from '../hooks/useDebounce'

export function LibraryPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<AnimeStatus>('')
  const [page, setPage] = useState(1)
  const genreId = searchParams.get('genre') ?? ''
  const debouncedQuery = useDebounce(query, 400)
  const { genres, state, retry } = useAnimeList({
    genreId,
    page,
    query: debouncedQuery,
    status,
  })

  if (state.status === 'loading' && genres.length === 0) {
    return <LoadingSpinner />
  }

  const handleQueryChange = (value: string) => {
    setQuery(value)
    setPage(1)
  }

  const handleStatusChange = (value: AnimeStatus) => {
    setStatus(value)
    setPage(1)
  }

  const handleGenreChange = (value: string) => {
    setSearchParams(
      (currentSearchParams) => {
        const nextSearchParams = new URLSearchParams(currentSearchParams)

        if (value) {
          nextSearchParams.set('genre', value)
        } else {
          nextSearchParams.delete('genre')
        }

        return nextSearchParams
      },
      { replace: true },
    )
    setPage(1)
  }

  const handleClearFilters = () => {
    setQuery('')
    setStatus('')
    handleGenreChange('')
    setPage(1)
  }

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <header className="mb-10">
        <h1 className="text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
          Anime Library
        </h1>
        <p className="mt-3 text-lg leading-7 text-zinc-500">
          Explore anime from across every genre and era.
        </p>
      </header>

      <LibraryControls
        genreId={genreId}
        genres={genres}
        query={query}
        status={status}
        onGenreChange={handleGenreChange}
        onQueryChange={handleQueryChange}
        onStatusChange={handleStatusChange}
      />

      {state.status === 'loading' ? <AnimeGridSkeleton /> : null}

      {state.status === 'error' ? (
        <ErrorMessage message={state.error.message} onRetry={retry} />
      ) : null}

      {state.status === 'ready' && state.data.data.length === 0 ? (
        <EmptyState
          hasActiveFilters={Boolean(query || status || genreId)}
          onClear={handleClearFilters}
        />
      ) : null}

      {state.status === 'ready' && state.data.data.length > 0 ? (
        <>
          <p className="mb-5 text-sm font-semibold text-zinc-600">
            Page {state.data.pagination.current_page}
          </p>

          <div className="grid grid-cols-1 gap-x-8 gap-y-10 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {state.data.data.map((anime) => (
              <AnimeCard anime={anime} key={anime.mal_id} />
            ))}
          </div>

          <Pagination
            currentPage={state.data.pagination.current_page}
            hasNextPage={state.data.pagination.has_next_page}
            lastPage={state.data.pagination.last_visible_page}
            onPageChange={handlePageChange}
          />
        </>
      ) : null}
    </>
  )
}
