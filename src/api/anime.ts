import type {
  AnimeDetail,
  AnimeListResponse,
  AnimeResponse,
} from '../types/anime'

const API_BASE_URL = 'https://api.jikan.moe/v4'
const ANIME_PER_PAGE = 20

export type AnimeStatus = '' | 'airing' | 'complete' | 'upcoming'

export interface AnimeListParams {
  genreId: string
  page: number
  query: string
  status: AnimeStatus
  signal?: AbortSignal
}

export async function fetchAnimeList({
  genreId,
  page,
  query,
  signal,
  status,
}: AnimeListParams): Promise<AnimeListResponse> {
  const searchParams = new URLSearchParams({
    limit: String(ANIME_PER_PAGE),
    order_by: 'score',
    page: String(page),
    sfw: 'true',
    sort: 'desc',
  })

  if (query.trim()) {
    searchParams.set('q', query.trim())
  }

  if (status) {
    searchParams.set('status', status)
  }

  if (genreId) {
    searchParams.set('genres', genreId)
  }

  const response = await fetch(`${API_BASE_URL}/anime?${searchParams}`, {
    signal,
  })

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error('Too many requests. Please wait a moment and try again.')
    }

    throw new Error(`Unable to load anime (${response.status})`)
  }

  return response.json() as Promise<AnimeListResponse>
}

export async function fetchAnime(
  animeId: number,
  signal?: AbortSignal,
): Promise<AnimeDetail> {
  const response = await fetch(`${API_BASE_URL}/anime/${animeId}`, { signal })

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error('Too many requests. Please wait a moment and try again.')
    }

    throw new Error(`Unable to load anime details (${response.status})`)
  }

  const animeResponse = (await response.json()) as AnimeResponse

  return animeResponse.data
}
