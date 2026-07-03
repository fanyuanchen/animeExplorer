export interface AnimeImage {
  image_url: string | null
  small_image_url: string | null
  large_image_url: string | null
}

export interface AnimeGenre {
  mal_id: number
  name: string
  type: string
  url: string
}

export interface Anime {
  mal_id: number
  title: string
  title_english: string | null
  images: {
    jpg: AnimeImage
  }
  score: number | null
  episodes: number | null
  status: string | null
  genres: AnimeGenre[]
}

export interface AnimeStudio {
  mal_id: number
  name: string
  type: string
  url: string
}

export interface AnimeDetail extends Anime {
  rank: number | null
  popularity: number | null
  synopsis: string | null
  year: number | null
  season: string | null
  studios: AnimeStudio[]
  rating: string | null
  trailer: {
    url: string | null
  }
}

export interface AnimeListResponse {
  data: Anime[]
  pagination: {
    last_visible_page: number
    has_next_page: boolean
    current_page: number
    items: {
      count: number
      total: number
      per_page: number
    }
  }
}

export interface AnimeResponse {
  data: AnimeDetail
}
