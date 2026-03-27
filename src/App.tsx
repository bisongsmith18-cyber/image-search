import { useEffect, useState } from 'react'
import SearchBar from './components/Searchbar'
import ImageGrid from './components/imagegrid'
import LoadMore from './components/loadmore'
import Modal from './components/modal'
import {
  type UnsplashImage,
  UnsplashApiError,
  fetchImages,
} from './api/unsplashAPI'
import './App.css'

function App() {
  const [query, setQuery] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')
  const [images, setImages] = useState<UnsplashImage[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [selectedImage, setSelectedImage] = useState<UnsplashImage | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!submittedQuery) {
      return
    }

    let isCancelled = false

    const loadImages = async () => {
      setLoading(true)
      setError('')

      try {
        const data = await fetchImages(submittedQuery, page)

        if (isCancelled) {
          return
        }

        setTotalPages(data.totalPages)
        setImages((currentImages) =>
          page === 1 ? data.results : [...currentImages, ...data.results],
        )
      } catch (err) {
        if (isCancelled) {
          return
        }

        if (err instanceof UnsplashApiError) {
          setError(err.message)
        } else {
          setError('Something went wrong while loading images. Please try again.')
        }
      } finally {
        if (!isCancelled) {
          setLoading(false)
        }
      }
    }

    void loadImages()

    return () => {
      isCancelled = true
    }
  }, [page, submittedQuery])

  const handleSearch = (nextQuery: string) => {
    const trimmedQuery = nextQuery.trim()

    if (!trimmedQuery) {
      setError('Enter a search term before searching.')
      setSubmittedQuery('')
      setImages([])
      setPage(1)
      setTotalPages(0)
      return
    }

    setQuery(trimmedQuery)
    setSubmittedQuery(trimmedQuery)
    setImages([])
    setPage(1)
    setTotalPages(0)
    setError('')
    setSelectedImage(null)
  }

  const handleLoadMore = () => {
    setPage((currentPage) => currentPage + 1)
  }

  const hasResults = images.length > 0
  const canLoadMore = hasResults && page < totalPages && !loading
  const showEmptyState =
    !loading && !error && Boolean(submittedQuery) && images.length === 0

  return (
    <div className="app-shell">
      <header className="hero">
        <p className="eyebrow">Unsplash Explorer</p>
        <h1>Find images that fit the moment.</h1>
        <p className="hero-copy">
          Search Unsplash, browse a responsive gallery, open any image in a
          larger view, and keep loading more results as you explore.
        </p>
        <SearchBar initialValue={query} onSearch={handleSearch} />
      </header>

      <main className="content">
        {error ? (
          <p className="status-message error-message" role="alert">
            {error}
          </p>
        ) : null}

        {loading && page === 1 ? (
          <p className="status-message" role="status">
            Loading images...
          </p>
        ) : null}

        {showEmptyState ? (
          <p className="status-message" role="status">
            No images found for "{submittedQuery}". Try another search.
          </p>
        ) : null}

        {hasResults ? (
          <>
            <ImageGrid images={images} onSelectImage={setSelectedImage} />
            <LoadMore onClick={handleLoadMore} disabled={!canLoadMore}>
              {loading ? 'Loading more...' : 'Load More'}
            </LoadMore>
          </>
        ) : null}
      </main>

      <Modal image={selectedImage} onClose={() => setSelectedImage(null)} />
    </div>
  )
}

export default App
