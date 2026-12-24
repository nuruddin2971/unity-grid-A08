export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6 animate-pulse">
        {/* Heading skeleton */}
        <div className="h-9 w-56 rounded-xl bg-slate-200 dark:bg-slate-800" />
        <div className="h-4 w-80 rounded-lg bg-slate-200 dark:bg-slate-800" />

        {/* Card grid skeleton */}
        <div className="grid grid-cols-1 gap-6 pt-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="aspect-[16/10] w-full bg-slate-200 dark:bg-slate-800" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-5 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
