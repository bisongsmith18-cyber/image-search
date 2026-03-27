import type { UnsplashImage } from '../api/unsplashAPI'
import ImageCard from './imagecard'

type ImageGridProps = {
  images: UnsplashImage[]
  onSelectImage: (image: UnsplashImage) => void
}

function ImageGrid({ images, onSelectImage }: ImageGridProps) {
  return (
    <section className="results-section" aria-label="Image search results">
      <div className="image-grid">
        {images.map((image) => (
          <ImageCard key={image.id} image={image} onClick={onSelectImage} />
        ))}
      </div>
    </section>
  )
}

export default ImageGrid
