import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { message } from "antd";
import {
  CodeOutlined,
  GlobalOutlined,
  CoffeeOutlined,
  TeamOutlined,
  CheckOutlined,
  ArrowRightOutlined,
  ThunderboltOutlined,
  MinusOutlined,
  PlusOutlined,
  ExperimentOutlined,
  SettingOutlined,
  ApiOutlined,
  CloudOutlined,
  DesktopOutlined,
} from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { fetchDomains, fetchDifficulties, fetchQuestions } from "../api/interviewService";
import { getLlmSettings } from "../api/llmService";
import { startSession } from "../store/interviewSlice";
import { SkeletonGrid } from "../components/Loader/SkeletonCard";
import Spinner from "../components/Loader/Spinner";

const DOMAIN_ICONS = {
  code: <CodeOutlined />,
  global: <GlobalOutlined />,
  coffee: <CoffeeOutlined />,
  team: <TeamOutlined />,
};

const PROVIDER_LABELS = {
  gemini: { name: "Google Gemini", icon: <CloudOutlined />, color: "mint" },
  groq: { name: "Groq (Llama 3)", icon: <ApiOutlined />, color: "mint" },
  ollama: { name: "Ollama (Local)", icon: <DesktopOutlined />, color: "mint" },
  mock: { name: "Offline / Mock", icon: <ExperimentOutlined />, color: "spark" },
};

function ApiStatusBanner() {
  const settings = getLlmSettings();
  const provider = settings.provider || "mock";
  const info = PROVIDER_LABELS[provider] || PROVIDER_LABELS.mock;
  const isAi = provider !== "mock";

  // Check if the key looks like a placeholder
  const hasRealKey =
    (provider === "gemini" && settings.geminiKey && !settings.geminiKey.includes("your_") && settings.geminiKey.length > 10) ||
    (provider === "groq" && settings.groqKey && !settings.groqKey.includes("your_") && settings.groqKey.length > 10) ||
    provider === "ollama" ||
    provider === "mock";

  const showWarning = isAi && !hasRealKey;

  return (
    <div
      className={`mb-6 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
        showWarning
          ? "border-coral/30 bg-coral/10 text-coral-400"
          : isAi
          ? "border-mint/30 bg-mint/10 text-mint"
          : "border-spark/30 bg-spark/10 text-spark"
      }`}
    >
      <span className="text-lg">{info.icon}</span>
      <div className="flex-1">
        <span className="font-semibold">{info.name}</span>
        {isAi && hasRealKey && (
          <span className="ml-2 opacity-70">
            — AI generates fresh questions & evaluates your answers in real-time
          </span>
        )}
        {showWarning && (
          <span className="ml-2">
            — API key looks invalid. Set your real key in <code className="rounded bg-white/10 px-1 font-mono text-xs">.env</code> and restart the dev server.
          </span>
        )}
        {!isAi && (
          <span className="ml-2 opacity-70">
            — Using local question bank (randomized). Set a Gemini API key in{" "}
            <code className="rounded bg-white/10 px-1 font-mono text-xs">.env</code>{" "}
            for AI-generated questions.
          </span>
        )}
      </div>
      <span className="shrink-0 text-xs opacity-60">{settings.geminiModel || settings.groqModel || settings.ollamaModel}</span>
    </div>
  );
}

const COUNT_OPTIONS = [3, 5, 10];

export default function DomainSelection() {
  const [domains, setDomains] = useState([]);
  const [difficulties, setDifficulties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);
  const [questionCount, setQuestionCount] = useState(5);
  const [starting, setStarting] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [d, diff] = await Promise.all([fetchDomains(), fetchDifficulties()]);
        if (!alive) return;
        setDomains(d);
        setDifficulties(diff);
      } catch {
        message.error("Couldn't load domains. Please refresh.");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const handleStart = async () => {
    if (!selectedDomain || !selectedDifficulty) return;
    setStarting(true);
    try {
      const questions = await fetchQuestions({
        domainId: selectedDomain.id,
        difficultyId: selectedDifficulty.id,
        count: questionCount,
      });
      dispatch(startSession({ domain: selectedDomain, difficulty: selectedDifficulty, questions }));
      navigate("/interview");
    } catch {
      message.error("Couldn't generate questions. Please try again.");
    } finally {
      setStarting(false);
    }
  };

  const estimatedMinutes = questionCount * 3;

  return (
    <div>
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-spark-700 dark:text-spark">
          New mock interview
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[rgb(var(--text-primary))]">
          What are you practicing for?
        </h1>
        <p className="mt-2 text-[rgb(var(--text-secondary))]">
          Choose a domain, difficulty, and number of questions. Questions are generated fresh each session.
        </p>
      </header>

      <ApiStatusBanner />

      {/* Domains */}
      <section className="mt-8">
        <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-wide text-[rgb(var(--text-secondary))]">
          1. Domain
        </h2>
        {loading ? (
          <SkeletonGrid count={4} />
        ) : (
          <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-4">
            {domains.map((d) => {
              const active = selectedDomain?.id === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedDomain(d)}
                  className={`group relative rounded-2xl border p-5 text-left shadow-soft transition ${
                    active
                      ? "border-spark bg-spark/10 ring-1 ring-spark"
                      : "border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))] hover:border-spark/60"
                  }`}
                >
                  {active && (
                    <span className="absolute right-4 top-4 flex h-5 w-5 items-center justify-center rounded-full bg-spark text-[10px] text-midnight-900">
                      <CheckOutlined />
                    </span>
                  )}
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-midnight-800 text-lg text-spark dark:bg-spark dark:text-midnight-900">
                    {DOMAIN_ICONS[d.icon]}
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-[rgb(var(--text-primary))]">
                    {d.label}
                  </h3>
                  <p className="mt-1.5 text-sm text-[rgb(var(--text-secondary))]">{d.blurb}</p>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Difficulty */}
      <section className="mt-10">
        <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-wide text-[rgb(var(--text-secondary))]">
          2. Difficulty
        </h2>
        {loading ? (
          <SkeletonGrid count={3} columns="sm:grid-cols-3" />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {difficulties.map((diff) => {
              const active = selectedDifficulty?.id === diff.id;
              return (
                <button
                  key={diff.id}
                  type="button"
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`rounded-2xl border p-5 text-left shadow-soft transition ${
                    active
                      ? "border-spark bg-spark/10 ring-1 ring-spark"
                      : "border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))] hover:border-spark/60"
                  }`}
                >
                  <h3 className="font-display text-base font-semibold text-[rgb(var(--text-primary))]">
                    {diff.label}
                  </h3>
                  <p className="mt-1.5 text-sm text-[rgb(var(--text-secondary))]">{diff.desc}</p>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Question Count */}
      <section className="mt-10">
        <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-wide text-[rgb(var(--text-secondary))]">
          3. Number of Questions
        </h2>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          {/* Preset buttons */}
          <div className="flex gap-3">
            {COUNT_OPTIONS.map((n) => {
              const active = questionCount === n;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => setQuestionCount(n)}
                  className={`relative flex h-16 w-16 flex-col items-center justify-center rounded-2xl border font-display font-bold shadow-soft transition ${
                    active
                      ? "border-spark bg-spark/10 text-spark-700 ring-1 ring-spark dark:text-spark"
                      : "border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))] text-[rgb(var(--text-primary))] hover:border-spark/60"
                  }`}
                >
                  {active && (
                    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-spark text-[8px] text-midnight-900">
                      <CheckOutlined />
                    </span>
                  )}
                  <span className="text-xl leading-none">{n}</span>
                  <span className="mt-0.5 text-[10px] font-normal opacity-60">Qs</span>
                </button>
              );
            })}
          </div>

          {/* Custom stepper */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-[rgb(var(--text-secondary))]">or custom:</span>
            <div className="flex items-center gap-0 overflow-hidden rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))]">
              <button
                type="button"
                aria-label="Decrease question count"
                onClick={() => setQuestionCount((c) => Math.max(1, c - 1))}
                disabled={questionCount <= 1}
                className="flex h-9 w-9 items-center justify-center text-[rgb(var(--text-secondary))] transition hover:text-[rgb(var(--text-primary))] disabled:opacity-30"
              >
                <MinusOutlined className="text-xs" />
              </button>
              <span className="w-8 text-center font-display text-sm font-bold text-[rgb(var(--text-primary))]">
                {questionCount}
              </span>
              <button
                type="button"
                aria-label="Increase question count"
                onClick={() => setQuestionCount((c) => Math.min(20, c + 1))}
                disabled={questionCount >= 20}
                className="flex h-9 w-9 items-center justify-center text-[rgb(var(--text-secondary))] transition hover:text-[rgb(var(--text-primary))] disabled:opacity-30"
              >
                <PlusOutlined className="text-xs" />
              </button>
            </div>
          </div>

          {/* Estimated duration */}
          <div className="flex items-center gap-1.5 rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))] px-3 py-1.5 text-xs text-[rgb(var(--text-secondary))]">
            <ThunderboltOutlined className="text-spark" />
            <span>~{estimatedMinutes} min session</span>
          </div>
        </div>
      </section>

      {/* Start */}
      <div className="sticky bottom-4 mt-10 flex items-center justify-end gap-3">
        {selectedDomain && selectedDifficulty && !starting && (
          <p className="text-sm text-[rgb(var(--text-secondary))]">
            {questionCount} questions · {selectedDomain.short} · {selectedDifficulty.label}
          </p>
        )}
        <button
          type="button"
          disabled={!selectedDomain || !selectedDifficulty || starting}
          onClick={handleStart}
          className="inline-flex items-center gap-2 rounded-full bg-spark px-6 py-3 text-sm font-semibold text-midnight-900 shadow-glow transition hover:bg-spark-400 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
        >
          {starting ? (
            <Spinner size="sm" label="" />
          ) : (
            <>
              Start interview <ArrowRightOutlined />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
