export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      {/* Top skeleton */}
      <div className="space-y-4 max-w-md">
        <div className="h-3 w-24 skeleton-shimmer rounded-full" />
        <div className="h-8 w-64 skeleton-shimmer" />
      </div>

      {/* Grid skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="border border-[#E4E3E1] bg-white p-4 space-y-3">
            <div className="aspect-3/4 skeleton-shimmer w-full" />
            <div className="h-4 skeleton-shimmer w-3/4" />
            <div className="h-3 skeleton-shimmer w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}
