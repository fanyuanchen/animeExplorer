import { useCallback, useEffect, useState } from 'react'
import {
  fetchAnimeList,
  type AnimeListParams,
  type AnimeStatus,
} from '../api/anime'
import { fetchGenres } from '../api/genres'
import type { AnimeListResponse } from '../types/anime'
import type { Genre } from '../types/genre'
import type { DataState } from '../types/state'

interface UseAnimeListResult {
  genres: Genre[]
  state: DataState<AnimeListResponse>
  retry: () => void
}

interface UseAnimeListParams {
  genreId: string
  page: number
  query: string
  status: AnimeStatus
}

export function useAnimeList({
  genreId,
  page,
  query,
  status,
}: UseAnimeListParams): UseAnimeListResult {
  const [state, setState] = useState<DataState<AnimeListResponse>>({
    status: 'loading',
  })
  const [genres, setGenres] = useState<Genre[]>([])
  const [retryCount, setRetryCount] = useState(0)

  const retry = useCallback(() => {
    setRetryCount((count) => count + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    setState({ status: 'loading' })

    const animeParams: AnimeListParams = {
      genreId,
      page,
      query,
      signal: controller.signal,
      status,
    }

    void Promise.all([fetchAnimeList(animeParams), fetchGenres()])
      .then(([animeData, genreData]) => {
        setGenres(genreData)
        setState({ status: 'ready', data: animeData })
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return
        }

        setState({
          status: 'error',
          error: error instanceof Error ? error : new Error('Unknown error'),
        })
      })

    return () => {
      controller.abort()
    }
  }, [genreId, page, query, retryCount, status])

  return { genres, state, retry }
}
