import { ErrorMessage } from '../components/ErrorMessage'
import { GenreCard } from '../components/GenreCard'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { useGenres } from '../hooks/useGenres'

export function GenresPage() {
  const { state, retry } = useGenres()

  if (state.status === 'loading') {
    return <LoadingSpinner />
  }

  if (state.status === 'error') {
    return (
      <>
        <header className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
            Genres
          </h1>
          <p className="mt-4 text-lg leading-7 text-zinc-500">
            The genre directory could not be loaded. Please try again.
          </p>
        </header>
        <ErrorMessage
          message={state.error.message}
          onRetry={retry}
          title="Unable to load genres"
        />
      </>
    )
  }

  return (
    <section>
      <header className="mb-10 max-w-2xl">
        <h1 className="text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
          Genres
        </h1>
        <p className="mt-3 text-lg leading-7 text-zinc-500">
          Browse every anime genre and jump straight into its library.
        </p>
      </header>

      {state.data.length > 0 ? (
        <ul className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {state.data.map((genre) => (
            <GenreCard genre={genre} key={genre.mal_id} />
          ))}
        </ul>
      ) : (
        <div className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-6 py-16 text-center">
          <h2 className="text-xl font-bold text-zinc-950">
            No genres available
          </h2>
          <p className="mt-2 text-zinc-500">
            The API returned an empty genre directory.
          </p>
        </div>
      )}
    </section>
  )
}
