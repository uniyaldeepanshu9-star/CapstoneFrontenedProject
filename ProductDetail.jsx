import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../store/cartSlice'
import { toggleWishlist, selectIsWishlisted } from '../store/wishlistSlice'
import { useProduct, useProducts } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'
import { useState } from 'react'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { product, loading, error } = useProduct(id)
  const isWishlisted = useSelector(selectIsWishlisted(Number(id)))
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  // Related products (same category)
  const { products } = useProducts(product?.category)
  const related = products.filter((p) => p.id !== product?.id).slice(0, 4)

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart(product))
    }
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleWishlist = () => {
    dispatch(toggleWishlist(product))
  }

  // ── Loading State ────────────────────────────────────────────
  if (loading) return (
    <div className="max-w-6xl mx-auto px-4 py-12 animate-pulse">
      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-gray-200 dark:bg-gray-700 rounded-3xl h-96" />
        <div className="space-y-4">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-full" />
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
          <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded w-full" />
          <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded w-full" />
        </div>
      </div>
    </div>
  )

  // ── Error State ──────────────────────────────────────────────
  if (error) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-6xl mb-4">😕</p>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">{error}</p>
      <button
        onClick={() => navigate('/products')}
        className="px-6 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
      >
        Back to Products
      </button>
    </div>
  )

  if (!product) return null

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">

      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 dark:text-gray-400 mb-6 flex gap-2 flex-wrap">
        <button onClick={() => navigate('/')} className="hover:text-indigo-600 transition">Home</button>
        <span>/</span>
        <button onClick={() => navigate('/products')} className="hover:text-indigo-600 transition">Products</button>
        <span>/</span>
        <span className="capitalize">{product.category}</span>
        <span>/</span>
        <span className="text-gray-800 dark:text-gray-200 line-clamp-1">{product.title}</span>
      </nav>

      {/* ── Main Product Section ── */}
      <div className="grid md:grid-cols-2 gap-12 mb-16">

        {/* Product Image */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-10 flex items-center justify-center border border-gray-100 dark:border-gray-700 shadow-sm">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-80 object-contain hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col">

          {/* Category */}
          <span className="text-sm text-indigo-500 font-semibold uppercase tracking-widest mb-2 capitalize">
            {product.category}
          </span>

          {/* Title */}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
            {product.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map((star) => (
                <span
                  key={star}
                  className={star <= Math.round(product.rating.rate)
                    ? 'text-yellow-400 text-lg'
                    : 'text-gray-300 text-lg'}
                >★</span>
              ))}
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {product.rating.rate} ({product.rating.count} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6">
            ${product.price.toFixed(2)}
          </div>

          {/* Description */}
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Quantity:</span>
            <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-full overflow-hidden">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >−</button>
              <span className="px-4 py-2 font-semibold text-gray-800 dark:text-white min-w-[3rem] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >+</button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 flex-wrap">
            <button
              onClick={handleAddToCart}
              className={`flex-1 py-3 rounded-full font-bold text-white transition-all duration-200 shadow-md
                ${added
                  ? 'bg-green-500 hover:bg-green-600'
                  : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95'
                }`}
            >
              {added ? '✓ Added to Cart!' : '🛒 Add to Cart'}
            </button>

            <button
              onClick={handleWishlist}
              className={`px-6 py-3 rounded-full font-bold border-2 transition-all duration-200
                ${isWishlisted
                  ? 'border-red-500 text-red-500 bg-red-50 dark:bg-red-900/20'
                  : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-red-400 hover:text-red-400'
                }`}
            >
              {isWishlisted ? '♥ Wishlisted' : '♡ Wishlist'}
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex gap-6 mt-8 text-xs text-gray-500 dark:text-gray-400">
            <span>🚚 Free Delivery</span>
            <span>↩️ Easy Returns</span>
            <span>🔒 Secure Payment</span>
          </div>

        </div>
      </div>

      {/* ── Related Products ── */}
      {related.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
            Related Products
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

    </main>
  )
}

export default ProductDetail