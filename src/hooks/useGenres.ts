import { useCallback, useEffect, useState } from 'react'
import { fetchGenres } from '../api/genres'
import type { Genre } from '../types/genre'
import type { DataState } from '../types/state'

interface UseGenresResult {
  state: DataState<Genre[]>
  retry: () => void
}

export function useGenres(): UseGenresResult {
  const [state, setState] = useState<DataState<Genre[]>>({
    status: 'loading',
  })
  const [retryCount, setRetryCount] = useState(0)

  const retry = useCallback(() => {
    setRetryCount((count) => count + 1)
  }, [])

  useEffect(() => {
    let isActive = true

    setState({ status: 'loading' })

    void fetchGenres()
      .then((genres) => {
        if (isActive) {
          setState({ status: 'ready', data: genres })
        }
      })
      .catch((error: unknown) => {
        if (isActive) {
          setState({
            status: 'error',
            error: error instanceof Error ? error : new Error('Unknown error'),
          })
        }
      })

    return () => {
      isActive = false
    }
  }, [retryCount])

  return { state, retry }
}
