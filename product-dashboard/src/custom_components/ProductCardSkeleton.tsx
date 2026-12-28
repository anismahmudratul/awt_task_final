export default function ProductCardSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="h-5 w-2/3 rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-5 w-16 rounded-full bg-zinc-200 dark:bg-zinc-700" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-1/2 rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-4 w-1/3 rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-4 w-1/4 rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-4 w-full rounded bg-zinc-200 dark:bg-zinc-700" />
          </div>
          <div className="mt-4 flex gap-2">
            <div className="h-8 w-24 rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-8 w-24 rounded bg-zinc-200 dark:bg-zinc-700" />
          </div>
        </div>
      ))}
    </div>
  );
}
