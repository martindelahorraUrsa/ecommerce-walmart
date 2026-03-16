import { useState, useEffect, useCallback } from 'react'

const DEFAULT_PARAMS = {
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

export function useProducts(filters) {
  const [products, setProducts] = useState([])
  const [pagination, setPagination] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    setError(null)

    const params = { ...DEFAULT_PARAMS, ...filters }
    const query = new URLSearchParams()

    Object.entries(params).forEach(([key, value]) => {
      if (value !== '' && value !== null && value !== undefined) {
        query.set(key, value)
      }
    })

    try {
      const res = await fetch(`/api/products?${query.toString()}`)
      if (!res.ok) throw new Error(`Error ${res.status}`)
      const json = await res.json()
      setProducts(json.data)
      setPagination(json.pagination)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [JSON.stringify(filters)])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  return { products, pagination, loading, error }
}

export function useCategories() {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const res = await fetch('/api/products?limit=100')
        const json = await res.json()
        const cats = [...new Set(json.data.map((p) => p.category))].sort()
        setCategories(cats)
      } catch {
        setCategories([])
      }
    }
    fetchAll()
  }, [])

  return categories
}

export function useBrands() {
  const [brands, setBrands] = useState([])

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const res = await fetch('/api/products?limit=100')
        const json = await res.json()
        const br = [...new Set(json.data.map((p) => p.brand))].sort()
        setBrands(br)
      } catch {
        setBrands([])
      }
    }
    fetchAll()
  }, [])

  return brands
}
