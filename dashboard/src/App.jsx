import { useState, useCallback } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import ProductCard from './components/ProductCard'
import Pagination from './components/Pagination'
import { useProducts, useCategories, useBrands } from './hooks/useProducts'
import './App.css'

const DEFAULT_FILTERS = {
  page: 1,
  limit: 12,
  search: '',
  category: '',
  brand: '',
  minPrice: '',
  maxPrice: '',
  sortBy: 'name',
  sortOrder: 'asc',
}

export default function App() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS)

  const { products, pagination, loading, error } = useProducts(filters)
  const categories = useCategories()
  const brands = useBrands()

  const updateFilters = useCallback((partial) => {
    setFilters((prev) => ({ ...prev, ...partial }))
  }, [])

  const handleSearch = (search) => {
    updateFilters({ search, page: 1 })
  }

  const handlePageChange = (page) => {
    updateFilters({ page })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app">
      <Header onSearch={handleSearch} searchValue={filters.search} />

      <div className="app__layout">
        <Sidebar
          filters={filters}
          onChange={updateFilters}
          categories={categories}
          brands={brands}
        />

        <main className="app__main">
          <div className="results-header">
            {filters.search ? (
              <h1 className="results-header__title">
                Resultados para{' '}
                <strong>&ldquo;{filters.search}&rdquo;</strong>
                {pagination && (
                  <span className="results-header__count">
                    ({pagination.total.toLocaleString()}+)
                  </span>
                )}
              </h1>
            ) : (
              <h1 className="results-header__title">
                Todos los productos
                {pagination && (
                  <span className="results-header__count">
                    ({pagination.total.toLocaleString()})
                  </span>
                )}
              </h1>
            )}
          </div>

          {error && (
            <div className="app__error">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <p>No se pudo conectar con la API. Asegurate de que el servidor esté corriendo en el puerto 3000.</p>
              <code>npm run dev</code> en la carpeta <code>api/</code>
            </div>
          )}

          {loading && !error && (
            <div className="app__loading">
              <div className="spinner" />
              <p>Cargando productos...</p>
            </div>
          )}

          {!loading && !error && products.length === 0 && (
            <div className="app__empty">
              <svg viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="30" stroke="#ddd" strokeWidth="2" />
                <path d="M20 44l8-12 6 8 4-6 6 10H20z" fill="#e8e8e8" />
                <circle cx="38" cy="22" r="5" fill="#e8e8e8" />
              </svg>
              <p>No se encontraron productos con los filtros aplicados.</p>
              <button
                className="app__empty-btn"
                onClick={() => setFilters(DEFAULT_FILTERS)}
              >
                Limpiar filtros
              </button>
            </div>
          )}

          {!loading && !error && products.length > 0 && (
            <>
              <div className="product-grid">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <Pagination pagination={pagination} onPageChange={handlePageChange} />
            </>
          )}
        </main>
      </div>
    </div>
  )
}
