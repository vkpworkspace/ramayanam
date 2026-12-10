export function LoadingState() {
  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6 animate-pulse"
      role="status"
      aria-label="Loading content"
    >
      <div className="h-6 w-40 rounded bg-[#E9DDC8]" />
      <div className="h-10 w-2/3 rounded bg-[#E9DDC8]" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {[1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="h-64 rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5]"
          />
        ))}
      </div>
    </div>
  );
}
