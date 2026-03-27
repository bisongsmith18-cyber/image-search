import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

type SearchBarProps = {
  initialValue: string
  onSearch: (query: string) => void
}

function SearchBar({ initialValue, onSearch }: SearchBarProps) {
  const [value, setValue] = useState(initialValue)

  useEffect(() => {
    setValue(initialValue)
  }, [initialValue])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSearch(value)
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <label className="search-label" htmlFor="image-query">
        Search for images
      </label>
      <div className="search-row">
        <input
          id="image-query"
          className="search-input"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Try nature, city lights, portraits..."
          autoComplete="off"
        />
        <button className="primary-button" type="submit">
          Search
        </button>
      </div>
    </form>
  )
}

export default SearchBar
