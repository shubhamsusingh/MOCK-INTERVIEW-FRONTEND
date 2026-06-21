import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-[rgb(var(--border))] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-sm text-[rgb(var(--text-secondary))] xs:px-5 sm:flex-row md:px-8">
        <p>© {new Date().getFullYear()} mockIQ — built for students, not for coaching budgets.</p>
        <div className="flex items-center gap-5">
          <Link to="/about" className="hover:text-spark-700 dark:hover:text-spark">
            About
          </Link>
          <Link to="/practice" className="hover:text-spark-700 dark:hover:text-spark">
            Start practicing
          </Link>
        </div>
      </div>
    </footer>
  );
}
