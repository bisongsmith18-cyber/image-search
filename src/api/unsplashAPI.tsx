const BASE_URL = 'https://api.unsplash.com/search/photos'
const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY
const PER_PAGE = 12

export type UnsplashImage = {
  id: string
  alt_description: string | null
  description: string | null
  urls: {
    small: string
    regular: string
  }
  user: {
    name: string
  }
}

type UnsplashSearchResponse = {
  results: UnsplashImage[]
  total_pages: number
}

export class UnsplashApiError extends Error {}

export async function fetchImages(
  query: string,
  page: number,
): Promise<{ results: UnsplashImage[]; totalPages: number }> {
  if (!ACCESS_KEY) {
    throw new UnsplashApiError(
      'Missing Unsplash access key. Add VITE_UNSPLASH_ACCESS_KEY to your environment.',
    )
  }

  const searchParams = new URLSearchParams({
    query,
    page: String(page),
    per_page: String(PER_PAGE),
    client_id: ACCESS_KEY,
  })

  const response = await fetch(`${BASE_URL}?${searchParams.toString()}`)

  if (!response.ok) {
    throw new UnsplashApiError(
      'Unable to fetch images from Unsplash right now. Please try again in a moment.',
    )
  }

  const data = (await response.json()) as UnsplashSearchResponse

  return {
    results: data.results,
    totalPages: data.total_pages,
  }
}
