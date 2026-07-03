import { useCallback, useEffect, useState } from 'react'
import { fetchAnime } from '../api/anime'
import type { AnimeDetail } from '../types/anime'
import type { DataState } from '../types/state'

interface UseAnimeDetailResult {
  state: DataState<AnimeDetail>
  retry: () => void
}

export function useAnimeDetail(
  animeId: number | null,
): UseAnimeDetailResult {
  const [state, setState] = useState<DataState<AnimeDetail>>({
    status: 'loading',
  })
  const [retryCount, setRetryCount] = useState(0)

  const retry = useCallback(() => {
    setRetryCount((count) => count + 1)
  }, [])

  useEffect(() => {
    if (animeId === null) {
      setState({
        status: 'error',
        error: new Error('The anime ID in this URL is invalid.'),
      })
      return
    }

    const controller = new AbortController()

    setState({ status: 'loading' })

    void fetchAnime(animeId, controller.signal)
      .then((anime) => {
        setState({ status: 'ready', data: anime })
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
  }, [animeId, retryCount])

  return { state, retry }
}
