import { useState } from 'react'
import './Sidebar.css'

function FilterSection({ title, children }) {
  const [open, setOpen] = useState(true)

  return (
    <div className="filter-section">
      <button className="filter-section__header" onClick={() => setOpen(!open)}>
        <span>{title}</span>
        <svg
          className={`filter-section__chevron ${open ? 'open' : ''}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && <div className="filter-section__body">{children}</div>}
    </div>
  )
}

export default function Sidebar({ filters, onChange, categories, brands }) {
  const handleCategory = (cat) => {
    onChange({ category: filters.category === cat ? '' : cat, page: 1 })
  }

  const handleBrand = (brand) => {
    onChange({ brand: filters.brand === brand ? '' : brand, page: 1 })
  }

  const handlePriceChange = (field, value) => {
    onChange({ [field]: value, page: 1 })
  }

  const handleSort = (e) => {
    const [sortBy, sortOrder] = e.target.value.split('-')
    onChange({ sortBy, sortOrder, page: 1 })
  }

  const hasActiveFilters =
    filters.category || filters.brand || filters.minPrice || filters.maxPrice

  return (
    <aside className="sidebar">
      <div className="sidebar__top">
        <h2 className="sidebar__title">Filtros</h2>
        {hasActiveFilters && (
          <button
            className="sidebar__clear"
            onClick={() =>
              onChange({ category: '', brand: '', minPrice: '', maxPrice: '', page: 1 })
            }
          >
            Limpiar todo
          </button>
        )}
      </div>

      <FilterSection title="Ordenar por">
        <select
          className="filter-select"
          value={`${filters.sortBy}-${filters.sortOrder}`}
          onChange={handleSort}
        >
          <option value="name-asc">Nombre A-Z</option>
          <option value="name-desc">Nombre Z-A</option>
          <option value="price-asc">Precio: menor a mayor</option>
          <option value="price-desc">Precio: mayor a menor</option>
          <option value="brand-asc">Marca A-Z</option>
        </select>
      </FilterSection>

      <FilterSection title="Precio">
        <div className="filter-price">
          <input
            type="number"
            placeholder="Min"
            className="filter-price__input"
            value={filters.minPrice}
            onChange={(e) => handlePriceChange('minPrice', e.target.value)}
            min="0"
          />
          <span className="filter-price__sep">—</span>
          <input
            type="number"
            placeholder="Max"
            className="filter-price__input"
            value={filters.maxPrice}
            onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
            min="0"
          />
        </div>
      </FilterSection>

      <FilterSection title="Categoría">
        <ul className="filter-list">
          {categories.map((cat) => (
            <li key={cat} className="filter-list__item">
              <label className="filter-list__label">
                <input
                  type="checkbox"
                  className="filter-list__checkbox"
                  checked={filters.category === cat}
                  onChange={() => handleCategory(cat)}
                />
                <span className="filter-list__text">{cat}</span>
              </label>
            </li>
          ))}
        </ul>
      </FilterSection>

      <FilterSection title="Marca">
        <ul className="filter-list">
          {brands.map((brand) => (
            <li key={brand} className="filter-list__item">
              <label className="filter-list__label">
                <input
                  type="checkbox"
                  className="filter-list__checkbox"
                  checked={filters.brand === brand}
                  onChange={() => handleBrand(brand)}
                />
                <span className="filter-list__text">{brand}</span>
              </label>
            </li>
          ))}
        </ul>
      </FilterSection>
    </aside>
  )
}
