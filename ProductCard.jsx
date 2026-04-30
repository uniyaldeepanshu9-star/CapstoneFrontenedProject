import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../store/cartSlice'
import { toggleWishlist, selectIsWishlisted } from '../store/wishlistSlice'

const ProductCard = ({ product }) => {
  const dispatch = useDispatch()
  const isWishlisted = useSelector(selectIsWishlisted(product.id))

  const handleAddToCart = (e) => {
    e.preventDefault()
    dispatch(addToCart(product))
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    dispatch(toggleWishlist(product))
  }

  return (
    <Link
      to={`/products/${product.id}`}
      className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl 
                 transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700
                 hover:-translate-y-1 flex flex-col"
    >
      {/* Wishlist button */}
      <button
        onClick={handleWishlist}
        className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center
                   bg-white dark:bg-gray-700 rounded-full shadow-md hover:scale-110 transition-transform"
        aria-label="Toggle wishlist"
      >
        <span className={isWishlisted ? 'text-red-500' : 'text-gray-400'}>
          {isWishlisted ? '♥' : '♡'}
        </span>
      </button>

      {/* Product Image */}
      <div className="bg-gray-50 dark:bg-gray-700 p-6 flex items-center justify-center h-52">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-1">
        {/* Category badge */}
        <span className="text-xs text-indigo-500 dark:text-indigo-400 font-medium uppercase tracking-wide mb-1 capitalize">
          {product.category}
        </span>

        {/* Title */}
        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100 line-clamp-2 mb-2 flex-1">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <span className="text-yellow-400 text-sm">★</span>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {product.rating?.rate} ({product.rating?.count})
          </span>
        </div>

        {/* Price + Add to Cart */}
        <div className="flex items-center justify-between mt-auto">
          <span className="text-lg font-bold text-gray-900 dark:text-white">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold
                       rounded-lg transition-colors duration-200 active:scale-95"
          >
            + Cart
          </button>
        </div>
      </div>
    </Link>
  )
}

export default ProductCard