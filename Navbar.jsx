import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { selectCartCount } from '../store/cartSlice'
import { selectWishlistItems } from '../store/wishlistSlice'
import { setSearchQuery } from '../store/filterSlice'
import { useTheme } from '../context/ThemeContext'
import React, { useState, useCallback } from 'react'

function debounce(fn, delay) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

const Navbar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cartCount = useSelector(selectCartCount)
  const wishlistItems = useSelector(selectWishlistItems)
  const { darkMode, toggleDarkMode } = useTheme()

  const handleSearch = useCallback(
    debounce((value) => {
      dispatch(setSearchQuery(value))
      navigate('/products')
    }, 400),
    [dispatch, navigate]
  )

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
          ShopNest
        </Link>
        <input
          type="text"
          placeholder="Search products..."
          onChange={(e) => handleSearch(e.target.value)}
          className="flex-1 max-w-md px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm"
        />
        <div className="flex items-center gap-4">
          <button onClick={toggleDarkMode} className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 transition">
            {darkMode ? '☀️' : '🌙'}
          </button>
          <Link to="/wishlist" className="relative text-gray-600 dark:text-gray-300 hover:text-red-500 transition">
            ♡
            {wishlistItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {wishlistItems.length}
              </span>
            )}
          </Link>
          <Link to="/cart" className="relative text-gray-600 dark:text-gray-300 hover:text-indigo-600 transition">
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <Link to="/profile" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 transition">
            👤
          </Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 pb-2 flex gap-6 text-sm font-medium overflow-x-auto">
        {['all', "men's clothing", "women's clothing", 'electronics', 'jewelery'].map((cat) => (
          <Link
            key={cat}
            to={`/products?category=${cat}`}
            className="capitalize text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 whitespace-nowrap transition"
          >
            {cat === 'all' ? 'All Products' : cat}
          </Link>
        ))}
      </div>
    </nav>
  )
}

export default Navbar