import type { ReactNode } from 'react'

type LoadMoreProps = {
  children: ReactNode
  disabled: boolean
  onClick: () => void
}

function LoadMore({ children, disabled, onClick }: LoadMoreProps) {
  return (
    <div className="load-more-wrap">
      <button
        className="secondary-button"
        type="button"
        onClick={onClick}
        disabled={disabled}
      >
        {children}
      </button>
    </div>
  )
}

export default LoadMore
