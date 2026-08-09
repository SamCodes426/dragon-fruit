export default function Loading() {
  return (
    <div role="status" aria-label="Loading">
      <div className="h-[70svh] w-full animate-pulse bg-forest-deep" />
      <div className="container-page section">
        <div className="h-4 w-32 animate-pulse rounded-full bg-muted" />
        <div className="mt-6 h-12 w-full max-w-2xl animate-pulse rounded-lg bg-muted" />
        <div className="mt-3 h-12 w-2/3 max-w-xl animate-pulse rounded-lg bg-muted" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="h-72 animate-pulse rounded-organic bg-muted"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
