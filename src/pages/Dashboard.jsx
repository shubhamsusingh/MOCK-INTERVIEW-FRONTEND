import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { message, Empty } from "antd";
import {
  TrophyOutlined,
  FieldTimeOutlined,
  BarChartOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { useSelector } from "react-redux";
import { fetchHistory } from "../api/interviewService";
import { SkeletonGrid, SkeletonCard } from "../components/Loader/SkeletonCard";

function StatCard({ icon, label, value, accent = "spark" }) {
  const accentClasses = {
    spark: "bg-spark/15 text-spark-700 dark:text-spark",
    mint: "bg-mint/15 text-mint-600 dark:text-mint",
    midnight: "bg-midnight-800/10 text-midnight-800 dark:bg-white/10 dark:text-paper",
  }[accent];

  return (
    <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))] p-5 shadow-soft">
      <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${accentClasses}`}>
        {icon}
      </div>
      <p className="mt-4 font-display text-2xl font-bold text-[rgb(var(--text-primary))]">
        {value}
      </p>
      <p className="mt-1 text-sm text-[rgb(var(--text-secondary))]">{label}</p>
    </div>
  );
}

export default function Dashboard() {
  const user = useSelector((s) => s.auth.user);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const data = await fetchHistory();
        if (alive) setHistory(data);
      } catch {
        message.error("Couldn't load your history.");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const totalSessions = history.length;
  const avgScore = totalSessions
    ? Math.round(history.reduce((sum, h) => sum + h.score, 0) / totalSessions)
    : 0;
  const bestScore = totalSessions ? Math.max(...history.map((h) => h.score)) : 0;

  return (
    <div>
      <div className="flex flex-col gap-4 xs:flex-row xs:items-center xs:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-spark-700 dark:text-spark">
            Welcome back{user?.name ? `, ${user.name}` : ""}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-[rgb(var(--text-primary))] sm:text-3xl">
            Your dashboard
          </h1>
        </div>
        <Link
          to="/practice"
          className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-spark px-5 py-2.5 text-sm font-semibold text-midnight-900 transition hover:bg-spark-400 xs:self-auto"
        >
          <PlusOutlined /> New mock interview
        </Link>
      </div>

      {/* Stats */}
      {loading ? (
        <div className="mt-8">
          <SkeletonGrid count={3} columns="sm:grid-cols-3" />
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            icon={<FieldTimeOutlined />}
            label="Sessions completed"
            value={totalSessions}
            accent="midnight"
          />
          <StatCard icon={<BarChartOutlined />} label="Average score" value={`${avgScore}/100`} />
          <StatCard
            icon={<TrophyOutlined />}
            label="Best score"
            value={`${bestScore}/100`}
            accent="mint"
          />
        </div>
      )}

      {/* History */}
      <div className="mt-10">
        <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-wide text-[rgb(var(--text-secondary))]">
          Recent sessions
        </h2>

        {loading ? (
          <div className="space-y-3">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : history.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[rgb(var(--border))] p-10">
            <Empty description="No sessions yet — your first one is one click away." />
            <div className="mt-4 flex justify-center">
              <Link
                to="/practice"
                className="inline-flex items-center gap-2 rounded-full bg-spark px-5 py-2.5 text-sm font-semibold text-midnight-900 hover:bg-spark-400"
              >
                <PlusOutlined /> Start practicing
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((h) => (
              <div
                key={h.id}
                className="flex flex-col gap-3 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))] p-4 shadow-soft sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold ${
                      h.score >= 70
                        ? "bg-mint/15 text-mint-600 dark:text-mint"
                        : h.score >= 45
                        ? "bg-spark/15 text-spark-700 dark:text-spark"
                        : "bg-coral/15 text-coral-600 dark:text-coral-400"
                    }`}
                  >
                    {h.score}
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-[rgb(var(--text-primary))]">
                      {h.domain} · {h.difficulty}
                    </p>
                    <p className="text-xs text-[rgb(var(--text-secondary))]">
                      {h.questionCount} questions · {new Date(h.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
