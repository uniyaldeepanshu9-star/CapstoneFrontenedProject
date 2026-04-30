// Skeleton card for loading state
export const ProductSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden animate-pulse">
    <div className="bg-gray-200 dark:bg-gray-700 h-52 w-full" />
    <div className="p-4 space-y-3">
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
      <div className="flex justify-between items-center pt-2">
        <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-16" />
      </div>
    </div>
  </div>
)

// Banner skeleton
export const BannerSkeleton = () => (
  <div className="animate-pulse bg-gray-200 dark:bg-gray-700 rounded-3xl h-72 md:h-96 w-full" />
)