import { Link } from 'react-router-dom'

const NotFound = () => (
  <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
    <h1 className="text-6xl font-bold text-indigo-600 mb-4">404</h1>
    <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">Page not found</p>
    <Link to="/" className="px-6 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition font-medium">
      Back to Home
    </Link>
  </div>
)

export default NotFound