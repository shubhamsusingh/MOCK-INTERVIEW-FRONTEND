import { RocketOutlined, ThunderboltOutlined, HeartOutlined } from "@ant-design/icons";

const POINTS = [
  {
    icon: <RocketOutlined />,
    title: "Closing the skill-to-opportunity gap",
    body: "Students outside metro cities often have the technical knowledge but never get to rehearse it under interview conditions. mockIQ gives them the same quality of preparation that expensive coaching institutes sell — at zero cost.",
  },
  {
    icon: <ThunderboltOutlined />,
    title: "Runs locally, stays free",
    body: "The grading engine runs on Ollama on your own machine. No subscription, no per-session fee, no dependency on a hosted API staying available or affordable.",
  },
  {
    icon: <HeartOutlined />,
    title: "Feedback you can actually use",
    body: "Instead of a single score, every answer is broken down into what was correct, what was missing, and what the ideal answer looks like — so the next attempt is genuinely better.",
  },
];

export default function About() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 xs:px-5 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-spark-700 dark:text-spark">
          About mockIQ
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[rgb(var(--text-primary))] sm:text-4xl">
          Built so practice isn't the privilege.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[rgb(var(--text-secondary))]">
          Most students from tier-2 cities don't fail interviews because they lack technical
          knowledge — they fail because they never get to practice in a real interview
          environment. Quality mock interview platforms are expensive, require scheduling, or
          simply aren't available at 2am the night before an interview. mockIQ exists to close
          that gap.
        </p>

        <div className="mt-12 space-y-8">
          {POINTS.map((p) => (
            <div key={p.title} className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-midnight-800 text-lg text-spark dark:bg-spark dark:text-midnight-900">
                {p.icon}
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-[rgb(var(--text-primary))]">
                  {p.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[rgb(var(--text-secondary))]">
                  {p.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))] p-6 sm:p-8">
          <h2 className="font-display text-lg font-semibold text-[rgb(var(--text-primary))]">
            How a session works
          </h2>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[rgb(var(--text-secondary))]">
            <li>
              <span className="font-semibold text-[rgb(var(--text-primary))]">1. Choose a domain and difficulty</span>{" "}
              — DSA, Web Dev, Java, or HR, at easy, medium, or hard.
            </li>
            <li>
              <span className="font-semibold text-[rgb(var(--text-primary))]">2. Answer questions as they're generated</span>{" "}
              — written the way you'd respond on an actual call.
            </li>
            <li>
              <span className="font-semibold text-[rgb(var(--text-primary))]">3. Review your score and breakdown</span>{" "}
              — correct points, gaps, and what the ideal answer looks like, instantly.
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
