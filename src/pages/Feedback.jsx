import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Collapse } from "antd";
import {
  CheckCircleFilled,
  WarningFilled,
  BulbFilled,
  RedoOutlined,
  DashboardOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { resetSession } from "../store/interviewSlice";

export default function Feedback() {
  const result = useSelector((s) => s.interview.result);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!result) navigate("/practice", { replace: true });
  }, [result, navigate]);

  if (!result) return null;

  const { domain, difficulty, average, breakdown } = result;
  const tone = average >= 70 ? "mint" : average >= 45 ? "spark" : "coral";
  const ringColor = { mint: "#2EC4B6", spark: "#FFB703", coral: "#E76F51" }[tone];

  const handlePracticeAgain = () => {
    dispatch(resetSession());
    navigate("/practice");
  };

  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-wider text-spark-700 dark:text-spark">
        Session complete
      </p>
      <h1 className="mt-2 font-display text-2xl font-bold text-[rgb(var(--text-primary))] sm:text-3xl">
        {domain?.label} · {difficulty?.label}
      </h1>

      {/* Score summary */}
      <div className="mt-6 flex flex-col items-center gap-6 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))] p-6 shadow-soft sm:flex-row sm:p-8">
        <div
          className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full"
          style={{
            background: `conic-gradient(${ringColor} ${average * 3.6}deg, rgba(125,125,125,0.15) 0deg)`,
          }}
        >
          <div className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-[rgb(var(--bg-elevated))]">
            <span className="font-display text-2xl font-bold text-[rgb(var(--text-primary))]">
              {average}
            </span>
          </div>
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold text-[rgb(var(--text-primary))]">
            {average >= 70
              ? "Strong session — you're interview-ready on this topic."
              : average >= 45
              ? "Good start — a bit more depth will take this further."
              : "Worth another pass before the real thing."}
          </h2>
          <p className="mt-1.5 text-sm text-[rgb(var(--text-secondary))]">
            Average score across {breakdown.length} question{breakdown.length > 1 ? "s" : ""}.
            Review each one below to see exactly what to improve.
          </p>
        </div>
      </div>

      {/* Per-question breakdown */}
      <div className="mt-8">
        <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-wide text-[rgb(var(--text-secondary))]">
          Question breakdown
        </h2>
        <Collapse
          accordion
          defaultActiveKey={["0"]}
          className="!border-none !bg-transparent [&_.ant-collapse-item]:!mb-3 [&_.ant-collapse-item]:!overflow-hidden [&_.ant-collapse-item]:!rounded-2xl [&_.ant-collapse-item]:!border [&_.ant-collapse-item]:!border-[rgb(var(--border))]"
          items={breakdown.map((q, i) => ({
            key: String(i),
            label: (
              <div className="flex items-center justify-between gap-3 pr-2">
                <span className="text-sm font-medium text-[rgb(var(--text-primary))]">
                  Q{i + 1}. {q.prompt}
                </span>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold ${
                    q.score >= 70
                      ? "bg-mint/15 text-mint-600 dark:text-mint"
                      : q.score >= 45
                      ? "bg-spark/15 text-spark-700 dark:text-spark"
                      : "bg-coral/15 text-coral-600 dark:text-coral-400"
                  }`}
                >
                  {q.score}/100
                </span>
              </div>
            ),
            children: (
              <div className="space-y-3 px-1 pb-1">
                <div className="rounded-lg bg-[rgb(var(--bg))] p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[rgb(var(--text-secondary))]">
                    Your answer
                  </p>
                  <p className="mt-1.5 font-mono text-sm text-[rgb(var(--text-primary))]">
                    {q.answer || "—"}
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-lg bg-mint/5 p-3">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-mint-600 dark:text-mint">
                      <CheckCircleFilled /> Correct
                    </p>
                    <p className="mt-1.5 text-sm text-[rgb(var(--text-secondary))]">
                      {q.whatWasCorrect}
                    </p>
                  </div>
                  <div className="rounded-lg bg-coral/5 p-3">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-coral-600 dark:text-coral-400">
                      <WarningFilled /> Missing
                    </p>
                    <p className="mt-1.5 text-sm text-[rgb(var(--text-secondary))]">
                      {q.whatWasMissing}
                    </p>
                  </div>
                </div>
                <div className="rounded-lg bg-spark/5 p-3">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-spark-700 dark:text-spark">
                    <BulbFilled /> Ideal answer
                  </p>
                  <p className="mt-1.5 text-sm text-[rgb(var(--text-secondary))]">{q.idealAnswer}</p>
                </div>
              </div>
            ),
          }))}
        />
      </div>

      <div className="mt-8 flex flex-col gap-3 xs:flex-row">
        <button
          type="button"
          onClick={handlePracticeAgain}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-spark px-6 py-3 text-sm font-semibold text-midnight-900 transition hover:bg-spark-400"
        >
          <RedoOutlined /> Practice again
        </button>
        <Link
          to="/dashboard"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[rgb(var(--border))] px-6 py-3 text-sm font-semibold text-[rgb(var(--text-primary))] transition hover:border-spark"
        >
          <DashboardOutlined /> Go to dashboard
        </Link>
      </div>
    </div>
  );
}
