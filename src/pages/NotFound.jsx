import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-7xl font-bold text-spark">404</p>
      <h1 className="mt-3 font-display text-xl font-semibold text-[rgb(var(--text-primary))]">
        This page didn't make it past the interview.
      </h1>
      <p className="mt-2 max-w-sm text-sm text-[rgb(var(--text-secondary))]">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-spark px-6 py-2.5 text-sm font-semibold text-midnight-900 hover:bg-spark-400"
      >
        Back to home
      </Link>
    </div>
  );
}
