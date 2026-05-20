// LoadingState — skeleton cards shown while the API is processing

export default function LoadingState() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Improved prompt skeleton */}
      <div className="rounded-2xl bg-surface border border-border p-6">
        <div className="h-4 w-32 bg-border rounded mb-4" />
        <div className="space-y-2">
          <div className="h-3 bg-border rounded w-full" />
          <div className="h-3 bg-border rounded w-5/6" />
          <div className="h-3 bg-border rounded w-4/6" />
        </div>
      </div>

      {/* Explanation skeleton */}
      <div className="rounded-2xl bg-surface border border-border p-6">
        <div className="h-4 w-40 bg-border rounded mb-4" />
        <div className="space-y-2">
          <div className="h-3 bg-border rounded w-3/4" />
          <div className="h-3 bg-border rounded w-2/3" />
          <div className="h-3 bg-border rounded w-4/5" />
        </div>
      </div>

      {/* Alternatives skeleton */}
      <div className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-2xl bg-surface border border-border p-6"
          >
            <div className="h-4 w-20 bg-border rounded mb-4" />
            <div className="space-y-2">
              <div className="h-3 bg-border rounded w-full" />
              <div className="h-3 bg-border rounded w-4/5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
