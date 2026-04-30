import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import {
  setCategory, setSortBy, setSearchQuery,
  resetFilters, selectFilters,
} from '../store/filterSlice'
import { useProducts, useCategories } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'
import { ProductSkeleton } from '../components/Skeleton'

const ITEMS_PER_PAGE = 8

const ProductListing = () => {
  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()
  const filters = useSelector(selectFilters)
  const [currentPage, setCurrentPage] = useState(1)
  const [localSearch, setLocalSearch] = useState('')

  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) dispatch(setCategory(cat))
  }, [searchParams])

  const { products, loading, error } = useProducts(
    filters.category !== 'all' ? filters.category : null
  )
  const { categories } = useCategories()

  const filtered = products
    .filter((p) => {
      const matchSearch = p.title.toLowerCase().includes(filters.searchQuery.toLowerCase())
      const matchPrice = p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
      return matchSearch && matchPrice
    })
    .sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price
      if (filters.sortBy === 'price-desc') return b.price - a.price
      if (filters.sortBy === 'rating') return b.rating.rate - a.rating.rate
      return 0
    })

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const handleSearch = (e) => {
    setLocalSearch(e.target.value)
    dispatch(setSearchQuery(e.target.value))
    setCurrentPage(1)
  }

  const handleCategory = (cat) => {
    dispatch(setCategory(cat))
    setCurrentPage(1)
  }

  const handleSort = (e) => {
    dispatch(setSortBy(e.target.value))
    setCurrentPage(1)
  }

  const handleReset = () => {
    dispatch(resetFilters())
    setLocalSearch('')
    setCurrentPage(1)
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">All Products</h1>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 mb-8 flex flex-wrap gap-4 items-center">
        <input
          type="text"
          value={localSearch}
          onChange={handleSearch}
          placeholder="Search products..."
          className="flex-1 min-w-48 px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm"
        />
        <select
          value={filters.sortBy}
          onChange={handleSort}
          className="px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none text-sm"
        >
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="rating">Top Rated</option>
        </select>
        <button onClick={handleReset} className="px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition">
          Reset
        </button>
      </div>

      <div className="flex gap-2 flex-wrap mb-6">
        {categories.map((cat) => (
          <button key={cat} onClick={() => handleCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition ${filters.category === cat ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:border-indigo-400'}`}>
            {cat === 'all' ? 'All' : cat}
          </button>
        ))}
      </div>

      {!loading && <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Showing {paginated.length} of {filtered.length} products</p>}

      {error && <div className="text-center py-20 text-red-500"><p>{error}</p></div>}

      {!loading && !error && filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-4xl mb-4">🔍</p>
          <p className="text-gray-500 dark:text-gray-400">No products found.</p>
          <button onClick={handleReset} className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition">Clear Filters</button>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {loading
          ? Array(8).fill(0).map((_, i) => <ProductSkeleton key={i} />)
          : paginated.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>

      {!loading && totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-10">
          <button onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))} disabled={currentPage === 1}
            className="px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-gray-700 transition text-sm">← Prev</button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button key={page} onClick={() => setCurrentPage(page)}
              className={`w-9 h-9 rounded-full text-sm font-medium transition ${currentPage === page ? 'bg-indigo-600 text-white' : 'border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-100'}`}>
              {page}
            </button>
          ))}
          <button onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))} disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-gray-700 transition text-sm">Next →</button>
        </div>
      )}
    </main>
  )
}

export default ProductListing