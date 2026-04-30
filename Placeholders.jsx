// Temporary placeholder — will be replaced with full page
const ComingSoon = ({ page }) => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
    <div className="text-6xl mb-4">🚧</div>
    <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{page} Page</h2>
    <p className="text-gray-500 dark:text-gray-400">Coming soon — we're building this next!</p>
  </div>
)

export const ProductListing = () => <ComingSoon page="Product Listing" />
export const Cart            = () => <ComingSoon page="Cart" />
export const Checkout        = () => <ComingSoon page="Checkout" />
export const Wishlist        = () => <ComingSoon page="Wishlist" />
export const Profile         = () => <ComingSoon page="Profile" />  