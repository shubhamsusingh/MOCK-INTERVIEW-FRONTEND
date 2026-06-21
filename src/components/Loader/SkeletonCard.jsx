import { Skeleton } from "antd";

/** Skeleton for a single stat / domain / history card. */
export function SkeletonCard({ className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))] p-5 shadow-soft ${className}`}
    >
      <Skeleton active title={{ width: "60%" }} paragraph={{ rows: 2, width: ["90%", "40%"] }} />
    </div>
  );
}

/** Grid of skeleton cards, e.g. while domains or history are loading. */
export function SkeletonGrid({ count = 4, columns = "sm:grid-cols-2 lg:grid-cols-4" }) {
  return (
    <div className={`grid grid-cols-1 ${columns} gap-4`}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

/** Skeleton for the question console while a question is being fetched. */
export function SkeletonConsole() {
  return (
    <div className="rounded-2xl bg-[rgb(var(--console-bg))] p-6 sm:p-8">
      <Skeleton.Input active size="small" style={{ width: 140, marginBottom: 16 }} />
      <Skeleton active title={false} paragraph={{ rows: 3, width: ["95%", "85%", "60%"] }} />
    </div>
  );
}
