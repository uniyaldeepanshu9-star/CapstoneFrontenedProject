import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import React, { Suspense, lazy } from 'react'
import store from './store/store'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import { Cart, Checkout, Wishlist, Profile } from './pages/Placeholders'
const ProductDetail=lazy(()=> import('./pages/ProductDetail'))

const Home           = lazy(() => import('./pages/Home'))
const ProductListing = lazy(() => import('./pages/ProductListing'))
const NotFound       = lazy(() => import('./pages/NotFound'))

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center dark:bg-gray-900">
    <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-indigo-500" />
  </div>
)

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
            <Navbar />
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/"             element={<Home />} />
                <Route path="/products"     element={<ProductListing />} />
                <Route path="/products/:id" element={<ProductDetail />} />
                <Route path="/cart"         element={<Cart />} />
                <Route path="/checkout"     element={<Checkout />} />
                <Route path="/wishlist"     element={<Wishlist />} />
                <Route path="/profile"      element={<Profile />} />
                <Route path="*"             element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  )
}

export default App