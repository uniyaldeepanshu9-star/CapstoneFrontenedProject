import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { setCategory } from '../store/filterSlice'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'
import { ProductSkeleton } from '../components/Skeleton'

// ── Category data ──────────────────────────────────────────────
const CATEGORIES = [
  { id: 'electronics',      label: 'Electronics',      emoji: '💻', color: 'from-blue-500 to-cyan-400' },
  { id: "men's clothing",   label: "Men's Fashion",    emoji: '👔', color: 'from-slate-600 to-slate-400' },
  { id: "women's clothing", label: "Women's Fashion",  emoji: '👗', color: 'from-pink-500 to-rose-400' },
  { id: 'jewelery',         label: 'Jewellery',        emoji: '💍', color: 'from-yellow-500 to-amber-400' },
]

// ── Hero Banner ─────────────────────────────────────────────────
const HeroBanner = () => (
  <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-600 px-8 py-16 md:px-16 md:py-24 mb-12">
    {/* Background decoration */}
    <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4" />
    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/4" />

    <div className="relative z-10 max-w-xl">
      <span className="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
        New Arrivals 2025
      </span>
      <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
        Shop the <br />
        <span className="text-yellow-300">Latest Trends</span>
      </h1>
      <p className="text-indigo-100 text-base md:text-lg mb-8 max-w-md">
        Discover thousands of products across electronics, fashion, and jewellery — all in one place.
      </p>
      <div className="flex gap-4 flex-wrap">
        <Link
          to="/products"
          className="px-6 py-3 bg-white text-indigo-600 font-bold rounded-full hover:bg-yellow-300 hover:text-indigo-800 transition-all duration-200 shadow-lg"
        >
          Shop Now →
        </Link>
        <Link
          to="/products"
          className="px-6 py-3 border-2 border-white/60 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-200"
        >
          View All
        </Link>
      </div>
    </div>
  </section>
)

// ── Category Cards ──────────────────────────────────────────────
const CategorySection = () => {
  const dispatch = useDispatch()

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Shop by Category
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            to={`/products?category=${cat.id}`}
            onClick={() => dispatch(setCategory(cat.id))}
            className={`bg-gradient-to-br ${cat.color} rounded-2xl p-6 flex flex-col items-center justify-center
                        text-white text-center hover:scale-105 transition-transform duration-200 shadow-md cursor-pointer`}
          >
            <span className="text-4xl mb-2">{cat.emoji}</span>
            <span className="font-bold text-sm">{cat.label}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}

// ── Featured Products ───────────────────────────────────────────
const FeaturedProducts = () => {
  const { products, loading, error } = useProducts()
  const featured = products.slice(0, 8)

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Featured Products
        </h2>
        <Link
          to="/products"
          className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm hover:underline"
        >
          View All →
        </Link>
      </div>

      {/* Error state */}
      {error && (
        <div className="text-center py-12 text-red-500 dark:text-red-400">
          <p className="text-lg font-medium">{error}</p>
          <p className="text-sm mt-1">Please check your internet connection.</p>
        </div>
      )}

      {/* Product grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {loading
          ? Array(8).fill(0).map((_, i) => <ProductSkeleton key={i} />)
          : featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
      </div>
    </section>
  )
}

// ── Promo Banner ────────────────────────────────────────────────
const PromoBanner = () => (
  <section className="mb-12 grid md:grid-cols-2 gap-5">
    <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl p-8 text-white flex flex-col justify-between min-h-40">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest opacity-80 mb-1">Limited Offer</p>
        <h3 className="text-2xl font-extrabold">Up to 40% OFF</h3>
        <p className="text-sm opacity-80 mt-1">On all electronics this week</p>
      </div>
      <Link
        to="/products?category=electronics"
        className="mt-4 self-start bg-white text-orange-600 font-bold px-4 py-2 rounded-full text-sm hover:bg-yellow-100 transition"
      >
        Grab Deal →
      </Link>
    </div>

    <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-8 text-white flex flex-col justify-between min-h-40">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest opacity-80 mb-1">New Season</p>
        <h3 className="text-2xl font-extrabold">Fresh Fashion Picks</h3>
        <p className="text-sm opacity-80 mt-1">Men's & women's collections</p>
      </div>
      <Link
        to="/products?category=men's clothing"
        className="mt-4 self-start bg-white text-emerald-700 font-bold px-4 py-2 rounded-full text-sm hover:bg-green-100 transition"
      >
        Shop Now →
      </Link>
    </div>
  </section>
)

// ── Main Home Page ──────────────────────────────────────────────
const Home = () => {
  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <HeroBanner />
      <CategorySection />
      <PromoBanner />
      <FeaturedProducts />
    </main>
  )
}

export default Home