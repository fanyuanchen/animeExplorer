import { Link, useParams } from 'react-router-dom'
import { AnimeDetail } from '../components/AnimeDetail'
import { ErrorMessage } from '../components/ErrorMessage'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { useAnimeDetail } from '../hooks/useAnimeDetail'
import { ROUTES } from '../routes'

function BackToLibraryLink() {
  return (
    <Link
      className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-violet-700 transition-colors hover:text-violet-900 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
      to={ROUTES.library}
    >
      <svg
        className="size-4"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="m12.5 5-5 5 5 5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      Back to Library
    </Link>
  )
}

export function DetailPage() {
  const { id } = useParams<{ id: string }>()
  const parsedId = Number(id)
  const animeId =
    id &&
    /^\d+$/.test(id) &&
    Number.isSafeInteger(parsedId) &&
    parsedId > 0
      ? parsedId
      : null
  const { state, retry } = useAnimeDetail(animeId)

  if (state.status === 'loading') {
    return <LoadingSpinner />
  }

  if (state.status === 'error') {
    return (
      <>
        <BackToLibraryLink />
        <section className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
            Anime details unavailable
          </h1>
          <p className="mt-4 text-lg leading-7 text-zinc-500">
            We couldn&apos;t load this anime. Use the retry button or return to
            the library.
          </p>
        </section>
        <ErrorMessage
          message={state.error.message}
          onRetry={retry}
          title="Unable to load anime details"
        />
      </>
    )
  }

  return (
    <>
      <BackToLibraryLink />
      <AnimeDetail anime={state.data} />
    </>
  )
}
