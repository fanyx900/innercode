import Link from "next/link";

type PreviewPageProps = {
  // searchParams might be missing, so we mark it optional
  searchParams?: {
    [key: string]: string | string[] | undefined;
  };
};

export default function PreviewPage(props: PreviewPageProps) {
  // safely read searchParams, even if it's undefined
  const params = props.searchParams ?? {};

  const rawName = params.name;
  const rawFocus = params.focus;

  const name =
    typeof rawName === "string" && rawName.trim().length > 0
      ? rawName.trim()
      : "";
  const focus =
    typeof rawFocus === "string" && rawFocus.trim().length > 0
      ? rawFocus.trim()
      : "";

  const displayName = name || "seeker";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-4">
        <div className="text-sm font-semibold text-slate-200">
          Mystic Insights
        </div>
        <Link
          href="/"
          className="text-xs text-slate-400 hover:text-slate-100 transition"
        >
          Back to home
        </Link>
      </header>

      <main className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-10">
        {/* Info badge */}
        <div className="rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-[11px] text-slate-100 flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
          <span>{displayName}, your initial snapshot is ready.</span>
          <span className="text-[10px] text-slate-400">
            You’re seeing a small part of the interpretation. The deeper layer
            unlocks with a free account.
          </span>
        </div>

        {/* Report card */}
        <section className="rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900/80 via-slate-950 to-slate-950 p-6 md:p-8 backdrop-blur space-y-6">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.25em] text-purple-200">
              Inner Snapshot
            </p>
            <h1 className="text-2xl md:text-3xl font-semibold text-white">
              Your current archetype:{" "}
              <span className="text-purple-300">
                &ldquo;The Restless Pathfinder&rdquo;
              </span>
            </h1>
            <p className="text-sm text-slate-300">
              This is just a structural example. Later, this page will show your
              real interpretation, generated from your answers.
            </p>
            {focus && (
              <p className="text-xs text-slate-400">
                Primary focus you selected:{" "}
                <span className="text-slate-100">{focus}</span>
              </p>
            )}
          </div>

          {/* Visible part (teaser) */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-slate-100">
              What shows on the surface 👁️
            </h2>
            <p className="text-sm text-slate-300">
              You’re at a point where you no longer accept living on autopilot.
              You feel your life needs a clearer direction, but you’re allergic
              to clichés and shallow motivational quotes.
            </p>
            <p className="text-sm text-slate-300">
              There’s a part of you that knows you’re capable of more, but
              something keeps you stuck: fear of making the wrong move, the
              pressure of other people’s expectations, or simple exhaustion
              from always holding everything together on your own.
            </p>
          </div>

          {/* Blurred section (locked content) */}
          <div className="relative mt-4 overflow-hidden rounded-xl border border-slate-700 bg-slate-900/80 p-4 md:p-5">
            <div className="space-y-2 opacity-40 blur-sm select-none pointer-events-none">
              <h3 className="text-sm font-semibold text-slate-100">
                What you don’t fully see yet (deeper conclusions)
              </h3>
              <p className="text-sm text-slate-300">
                Here we’ll explore your unconscious patterns, the core wound you
                keep touching in relationships or career, and how your date of
                birth interacts with the dream/situation you described.
              </p>
              <p className="text-sm text-slate-300">
                You’ll get concrete recommendations: what to pay attention to
                over the next months, what type of people support your growth,
                and which environments quietly drain you.
              </p>
            </div>

            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/80 to-slate-950/95" />

            <div className="relative flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-200">
                  Locked Content
                </p>
                <p className="text-sm text-slate-200">
                  The deeper part of your report is locked in this snapshot.
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  Create a free account to save your report and unlock the full
                  interpretation once the AI has generated it.
                </p>
              </div>

              <Link
                href="/sign-up"
                className="mt-3 inline-flex items-center justify-center rounded-full bg-violet-600 px-5 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition"
              >
                Create a free account &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* Secondary info */}
        <section className="space-y-3 text-xs text-slate-400">
          <p>
            In the final version, this page will display your actual report,
            based on the answers you gave in the quiz. For now it’s just a UX
            mockup so we can define the flow clearly.
          </p>
          <p>
            After you create an account and the AI generates your reading,
            you’ll be able to read the full report here and see your history
            inside your dashboard.
          </p>
        </section>
      </main>
    </div>
  );
}
