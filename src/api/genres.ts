import type { Genre, GenresResponse } from '../types/genre'

const GENRES_URL = 'https://api.jikan.moe/v4/genres/anime'

let genresPromise: Promise<Genre[]> | null = null

export function fetchGenres(): Promise<Genre[]> {
  genresPromise ??= fetch(GENRES_URL)
    .then((response) => {
      if (!response.ok) {
        if (response.status === 429) {
          throw new Error(
            'Too many requests. Please wait a moment and try again.',
          )
        }

        throw new Error(`Unable to load genres (${response.status})`)
      }

      return response.json() as Promise<GenresResponse>
    })
    .then((response) => response.data)
    .catch((error: unknown) => {
      genresPromise = null
      throw error
    })

  return genresPromise
}
