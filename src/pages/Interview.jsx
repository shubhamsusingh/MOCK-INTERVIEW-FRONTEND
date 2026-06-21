import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input, message, Progress } from "antd";
import {
  SendOutlined,
  ArrowRightOutlined,
  CheckCircleFilled,
  WarningFilled,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { saveAnswer, goToQuestion, setResult, resetSession } from "../store/interviewSlice";
import { submitAnswer } from "../api/interviewService";
import { SkeletonConsole } from "../components/Loader/SkeletonCard";

export default function Interview() {
  const { domain, difficulty, questions, currentIndex } = useSelector((s) => s.interview);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [draft, setDraft] = useState("");
  const [phase, setPhase] = useState("answering"); // 'answering' | 'grading' | 'reviewing'
  const [feedback, setFeedback] = useState(null);
  const [collected, setCollected] = useState([]);

  useEffect(() => {
    if (!questions || questions.length === 0) {
      navigate("/practice", { replace: true });
    }
  }, [questions, navigate]);

  if (!questions || questions.length === 0) {
    return <SkeletonConsole />;
  }

  const total = questions.length;
  const question = questions[currentIndex];
  const isLast = currentIndex === total - 1;

  const handleSubmit = async () => {
    if (!draft.trim()) {
      message.warning("Write an answer before submitting.");
      return;
    }
    setPhase("grading");
    try {
      const result = await submitAnswer({ question, answer: draft });
      dispatch(saveAnswer({ questionId: question.id, answer: draft }));
      setFeedback(result);
      setCollected((prev) => [...prev, result]);
      setPhase("reviewing");
    } catch {
      message.error("Couldn't grade that answer. Please try again.");
      setPhase("answering");
    }
  };

  const handleNext = () => {
    if (isLast) {
      const all = [...collected];
      const average = Math.round(all.reduce((sum, r) => sum + r.score, 0) / all.length);
      dispatch(
        setResult({
          domain,
          difficulty,
          average,
          breakdown: all,
          completedAt: new Date().toISOString(),
        })
      );
      navigate("/feedback");
      return;
    }
    dispatch(goToQuestion(currentIndex + 1));
    setDraft("");
    setFeedback(null);
    setPhase("answering");
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex flex-col gap-2 xs:flex-row xs:items-center xs:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-spark-700 dark:text-spark">
            {domain?.label} · {difficulty?.label}
          </p>
          <h1 className="font-display text-xl font-bold text-[rgb(var(--text-primary))] sm:text-2xl">
            Question {currentIndex + 1} of {total}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            dispatch(resetSession());
            navigate("/practice");
          }}
          className="self-start text-sm font-medium text-[rgb(var(--text-secondary))] underline-offset-2 hover:underline xs:self-auto"
        >
          End session
        </button>
      </div>

      <Progress
        percent={Math.round(((currentIndex + (phase === "reviewing" ? 1 : 0)) / total) * 100)}
        showInfo={false}
        strokeColor="#FFB703"
        trailColor="rgba(125,125,125,0.15)"
        className="mb-6"
      />

      {/* Console card */}
      <div className="overflow-hidden rounded-2xl bg-[rgb(var(--console-bg))] shadow-card">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-5 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-coral/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-spark/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-mint/70" />
          <span className="ml-auto font-mono text-xs text-white/40">mockIQ console</span>
        </div>

        <div className="space-y-5 p-5 sm:p-7">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-spark/80">
              Interviewer
            </p>
            <p className="mt-2 font-mono text-base leading-relaxed text-[rgb(var(--console-text))]">
              {question.prompt}
            </p>
          </div>

          {phase !== "reviewing" ? (
            <div>
              <Input.TextArea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Type your answer the way you'd say it on a call..."
                autoSize={{ minRows: 5, maxRows: 10 }}
                disabled={phase === "grading"}
                className="!rounded-xl !border-white/15 !bg-white/5 !font-mono !text-sm !text-white placeholder:!text-white/30 focus:!border-spark"
              />
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={phase === "grading"}
                  className="inline-flex items-center gap-2 rounded-full bg-spark px-5 py-2.5 text-sm font-semibold text-midnight-900 transition hover:bg-spark-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {phase === "grading" ? "Grading…" : "Submit answer"}
                  <SendOutlined />
                </button>
              </div>
              {phase === "grading" && (
                <div className="mt-4 flex items-center gap-2 font-mono text-xs text-white/40">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-spark opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-spark" />
                  </span>
                  Evaluating your answer against the ideal response…
                </div>
              )}
            </div>
          ) : (
            <FeedbackCard feedback={feedback} />
          )}
        </div>
      </div>

      {phase === "reviewing" && (
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 rounded-full bg-midnight-800 px-6 py-3 text-sm font-semibold text-paper transition hover:bg-midnight-700 dark:bg-spark dark:text-midnight-900 dark:hover:bg-spark-400"
          >
            {isLast ? "View full results" : "Next question"} <ArrowRightOutlined />
          </button>
        </div>
      )}
    </div>
  );
}

function FeedbackCard({ feedback }) {
  if (!feedback) return null;
  const tone = feedback.score >= 70 ? "mint" : feedback.score >= 45 ? "spark" : "coral";
  const toneClasses = {
    mint: "border-mint/30 bg-mint/10 text-mint",
    spark: "border-spark/30 bg-spark/10 text-spark",
    coral: "border-coral/30 bg-coral/10 text-coral-400",
  };

  return (
    <div className="space-y-4 animate-fade-up">
      <div className={`flex items-center gap-4 rounded-xl border p-4 ${toneClasses[tone]}`}>
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-current/30 font-display text-base font-bold">
          {feedback.score}
        </div>
        <div>
          <p className="text-sm font-semibold">
            {feedback.score >= 70
              ? "Strong answer"
              : feedback.score >= 45
              ? "On the right track"
              : "Needs more depth"}
          </p>
          <p className="font-mono text-xs text-white/50">Score out of 100</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-white/5 p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-mint">
            <CheckCircleFilled /> What was correct
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/70">{feedback.whatWasCorrect}</p>
        </div>
        <div className="rounded-xl bg-white/5 p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-coral-400">
            <WarningFilled /> What was missing
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/70">{feedback.whatWasMissing}</p>
        </div>
      </div>

      <div className="rounded-xl border border-spark/20 bg-spark/5 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-spark">Ideal answer</p>
        <p className="mt-2 font-mono text-sm leading-relaxed text-white/80">
          {feedback.idealAnswer}
        </p>
      </div>
    </div>
  );
}
