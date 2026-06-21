/**
 * Branded loading spinner — a pulsing ring in the brand's "spark" amber,
 * used for short async waits (auth, submitting an answer, etc).
 * For content-shaped loading (lists, cards) use SkeletonCard instead.
 */
export default function Spinner({ label = "Loading", size = "md", full = false }) {
  const dims = { sm: "h-6 w-6", md: "h-10 w-10", lg: "h-16 w-16" }[size] || "h-10 w-10";

  const content = (
    <div className="flex flex-col items-center justify-center gap-3" role="status" aria-live="polite">
      <div className={`relative ${dims}`}>
        <span className="absolute inset-0 rounded-full border-2 border-spark/30" />
        <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-spark animate-spin" />
        <span className="absolute inset-0 rounded-full border border-spark animate-pulse-ring" />
      </div>
      {label && (
        <span className="text-sm font-medium text-[rgb(var(--text-secondary))]">{label}</span>
      )}
    </div>
  );

  if (!full) return content;

  return (
    <div className="flex min-h-[40vh] w-full items-center justify-center">
      {content}
    </div>
  );
}
