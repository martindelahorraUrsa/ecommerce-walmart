import { useState, useEffect, useRef } from 'react'
import './Header.css'

export default function Header({ onSearch, searchValue }) {
  const [inputValue, setInputValue] = useState(searchValue || '')
  const debounceRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    clearTimeout(debounceRef.current)
    onSearch(inputValue.trim())
  }

  const handleChange = (e) => {
    const value = e.target.value
    setInputValue(value)

    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      onSearch(value.trim())
    }, 400)
  }

  useEffect(() => () => clearTimeout(debounceRef.current), [])

  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__logo">
          <svg viewBox="0 0 40 40" fill="none" className="header__logo-icon">
            <circle cx="20" cy="20" r="20" fill="#FFC220" />
            <path d="M20 8l2.5 7.5H30l-6 4.5 2.5 7.5L20 23l-6.5 4.5 2.5-7.5-6-4.5h7.5L20 8z" fill="#0071CE" />
          </svg>
          <span className="header__logo-text">Catálogo</span>
        </div>

        <form className="header__search" onSubmit={handleSubmit}>
          <input
            type="text"
            className="header__search-input"
            placeholder="Buscar productos..."
            value={inputValue}
            onChange={handleChange}
          />
          <button type="submit" className="header__search-btn" aria-label="Buscar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </form>

        
      </div>
    </header>
  )
}
