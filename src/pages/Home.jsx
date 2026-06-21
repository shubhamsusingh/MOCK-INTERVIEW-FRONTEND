import { Link } from "react-router-dom";
import {
  ArrowRightOutlined,
  CodeOutlined,
  GlobalOutlined,
  CoffeeOutlined,
  TeamOutlined,
  ThunderboltOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  AimOutlined,
} from "@ant-design/icons";
import { DOMAINS } from "../api/mockData";

const DOMAIN_ICONS = {
  code: <CodeOutlined />,
  global: <GlobalOutlined />,
  coffee: <CoffeeOutlined />,
  team: <TeamOutlined />,
};

const PROBLEMS = [
  {
    icon: <DollarOutlined />,
    title: "Mock interviews cost money",
    body: "Quality platforms charge per session, putting real practice out of reach for most students outside metro cities.",
  },
  {
    icon: <ClockCircleOutlined />,
    title: "Scheduling beats availability",
    body: "Booked slots and limited mentor hours mean you practice when a calendar allows it, not when you're ready.",
  },
  {
    icon: <AimOutlined />,
    title: "Feedback is missing entirely",
    body: "Most attempts end with a vague \"good\" or \"needs work\" — never the why, and never the ideal answer.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Pick your domain & level",
    body: "DSA, Web Dev, Java, or HR — choose easy, medium, or hard, the way a real screening round would.",
  },
  {
    n: "02",
    title: "Answer AI-generated questions",
    body: "Type your answer like you would on a call. No scheduling, no waiting room — available 24/7.",
  },
  {
    n: "03",
    title: "Get a score and a breakdown",
    body: "See exactly what was correct, what was missing, and what the ideal answer looks like — instantly.",
  },
];

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-16 pt-12 xs:px-5 sm:pt-16 md:px-8 md:pb-24 md:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* Left: thesis */}
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-spark/40 bg-spark/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-spark-700 dark:text-spark">
              <ThunderboltOutlined /> Built for tier-2 cities, not metro budgets
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[rgb(var(--text-primary))] xs:text-[2.75rem] md:text-5xl lg:text-[3.4rem]">
              Practice the interview,
              <br />
              not just the answer.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[rgb(var(--text-secondary))] sm:text-lg">
              An AI-powered mock interview platform for DSA, Web Dev, Java and HR rounds —
              pick a domain, answer real questions, and get a detailed score the moment you
              finish. Runs locally on Ollama, so it's free, always on.
            </p>
            <div className="mt-8 flex flex-col gap-3 xs:flex-row xs:items-center">
              <Link
                to="/practice"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-spark px-6 py-3 text-sm font-semibold text-midnight-900 shadow-glow transition hover:bg-spark-400"
              >
                Start a mock interview
                <ArrowRightOutlined className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[rgb(var(--border))] px-6 py-3 text-sm font-semibold text-[rgb(var(--text-primary))] transition hover:border-spark"
              >
                See how it works
              </a>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-[rgb(var(--border))] pt-6">
              <div>
                <dt className="text-2xl font-bold font-display text-[rgb(var(--text-primary))]">4</dt>
                <dd className="text-xs text-[rgb(var(--text-secondary))]">interview domains</dd>
              </div>
              <div>
                <dt className="text-2xl font-bold font-display text-[rgb(var(--text-primary))]">24/7</dt>
                <dd className="text-xs text-[rgb(var(--text-secondary))]">always available</dd>
              </div>
              <div>
                <dt className="text-2xl font-bold font-display text-[rgb(var(--text-primary))]">₹0</dt>
                <dd className="text-xs text-[rgb(var(--text-secondary))]">cost, runs on Ollama</dd>
              </div>
            </dl>
          </div>

          {/* Right: signature interview console preview */}
          <div className="relative animate-fade-up [animation-delay:120ms]">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-spark/10 blur-2xl" />
            <div className="overflow-hidden rounded-2xl bg-[rgb(var(--console-bg))] shadow-card">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-coral/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-spark/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-mint/70" />
                </div>
                <span className="font-mono text-xs text-white/40">DSA · Medium · Q2 of 3</span>
              </div>
              <div className="space-y-4 p-5 sm:p-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-spark/80">
                    Interviewer
                  </p>
                  <p className="mt-1.5 font-mono text-sm leading-relaxed text-[rgb(var(--console-text))]">
                    How would you detect a cycle in a linked list?
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/40">
                    Your answer
                  </p>
                  <p className="mt-1.5 font-mono text-sm leading-relaxed text-white/70">
                    Use Floyd's cycle detection — slow and fast pointers, if they ever
                    meet there's a cycle...
                  </p>
                </div>
                <div className="flex items-center gap-4 rounded-xl border border-mint/30 bg-mint/10 p-4">
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-mint/30">
                    <span className="font-display text-base font-bold text-mint">86</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-mint">Strong answer</p>
                    <p className="font-mono text-xs text-white/50">
                      Missing: explain why it's O(1) space.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="border-t border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))]/40 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 xs:px-5 md:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-coral-600 dark:text-coral-400">
              The problem
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[rgb(var(--text-primary))] sm:text-3xl">
              Technical knowledge isn't the gap. Practice is.
            </h2>
            <p className="mt-3 text-[rgb(var(--text-secondary))]">
              Students from tier-2 cities like Dehradun fail interviews not from lack of
              skill, but from never sitting in a real interview environment before the one
              that counts.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {PROBLEMS.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] p-6 shadow-soft"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral/10 text-lg text-coral-600 dark:text-coral-400">
                  {p.icon}
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-[rgb(var(--text-primary))]">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--text-secondary))]">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 xs:px-5 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-spark-700 dark:text-spark">
            How it works
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[rgb(var(--text-primary))] sm:text-3xl">
            Three steps, every time you open it
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
            {STEPS.map((s, i) => (
              <div key={s.n} className="relative">
                <span className="font-display text-4xl font-bold text-[rgb(var(--border))]">
                  {s.n}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[rgb(var(--text-primary))]">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--text-secondary))]">
                  {s.body}
                </p>
                {i < STEPS.length - 1 && (
                  <span className="absolute -right-3 top-2 hidden text-2xl text-[rgb(var(--border))] sm:block">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOMAINS */}
      <section className="border-t border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))]/40 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 xs:px-5 md:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-spark-700 dark:text-spark">
                Choose a domain
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[rgb(var(--text-primary))] sm:text-3xl">
                Practice where you're actually interviewing
              </h2>
            </div>
            <Link
              to="/practice"
              className="hidden items-center gap-1.5 text-sm font-semibold text-spark-700 dark:text-spark sm:inline-flex"
            >
              View all <ArrowRightOutlined />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-4">
            {DOMAINS.map((d) => (
              <Link
                key={d.id}
                to="/practice"
                className="group rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] p-5 shadow-soft transition hover:-translate-y-1 hover:border-spark hover:shadow-card"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-midnight-800 text-lg text-spark dark:bg-spark dark:text-midnight-900">
                  {DOMAIN_ICONS[d.icon]}
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-[rgb(var(--text-primary))]">
                  {d.label}
                </h3>
                <p className="mt-1.5 text-sm text-[rgb(var(--text-secondary))]">{d.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 xs:px-5 md:px-8">
          <div className="flex flex-col items-start gap-6 rounded-[1.75rem] bg-midnight-800 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-12">
            <div>
              <h2 className="font-display text-2xl font-bold text-paper sm:text-3xl">
                Your next interview shouldn't be your first real one.
              </h2>
              <p className="mt-2 max-w-lg text-sm text-white/60 sm:text-base">
                Free, local, available right now. No coaching fee, no waitlist.
              </p>
            </div>
            <Link
              to="/practice"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-spark px-6 py-3 text-sm font-semibold text-midnight-900 transition hover:bg-spark-400"
            >
              Start practicing <ArrowRightOutlined />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
