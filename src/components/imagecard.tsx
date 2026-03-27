import type { UnsplashImage } from '../api/unsplashAPI'

type ImageCardProps = {
  image: UnsplashImage
  onClick: (image: UnsplashImage) => void
}

function ImageCard({ image, onClick }: ImageCardProps) {
  const imageDescription =
    image.alt_description ?? image.description ?? 'Unsplash photo'

  return (
    <button className="image-card" type="button" onClick={() => onClick(image)}>
      <img
        className="image-card-photo"
        src={image.urls.small}
        alt={imageDescription}
        loading="lazy"
      />
      <span className="image-card-meta">Photo by {image.user.name}</span>
    </button>
  )
}

export default ImageCard
