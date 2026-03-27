import { useEffect } from 'react'
import type { UnsplashImage } from '../api/unsplashAPI'

type ModalProps = {
  image: UnsplashImage | null
  onClose: () => void
}

function Modal({ image, onClose }: ModalProps) {
  useEffect(() => {
    if (!image) {
      return
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [image, onClose])

  if (!image) {
    return null
  }

  const description =
    image.description ?? image.alt_description ?? 'No description available.'
  const imageDescription =
    image.alt_description ?? image.description ?? 'Selected Unsplash photo'

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-panel"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Selected image"
      >
        <button className="modal-close" type="button" onClick={onClose}>
          Close
        </button>
        <img className="modal-image" src={image.urls.regular} alt={imageDescription} />
        <div className="modal-copy">
          <p>{description}</p>
          <p className="modal-credit">Photo by {image.user.name}</p>
        </div>
      </div>
    </div>
  )
}

export default Modal
