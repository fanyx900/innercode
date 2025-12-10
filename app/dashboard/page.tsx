"use client";

import Link from "next/link";
import { UserButton, useUser } from "@clerk/nextjs";

type ModuleStatus = "active" | "coming_soon";

type ModuleConfig = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  status: ModuleStatus;
  ctaLabel: string;
  href?: string;
  badge?: string;
};

const MODULES: ModuleConfig[] = [
  {
    id: "numerology",
    title: "Numerology Snapshot",
    tagline: "Deep life pattern reading",
    description:
      "A detailed reading of your current life pattern based on your birth date, main focus and a recurring dream or situation.",
    status: "active",
    ctaLabel: "Start Numerology Snapshot",
    href: "/start-reading",
    badge: "Live",
  },
  {
    id: "love-path",
    title: "Love Path Reading",
    tagline: "Your patterns in love",
    description:
      "A future module focused on attachment patterns, timing in relationships and emotional availability.",
    status: "coming_soon",
    ctaLabel: "Coming soon",
    badge: "Soon",
  },
  {
    id: "dream-decoder",
    title: "Dream Decoder",
    tagline: "Symbolic messages from dreams",
    description:
      "A future module focused on decoding recurring dreams and night images as messages from your unconscious.",
    status: "coming_soon",
    ctaLabel: "Coming soon",
    badge: "Soon",
  },
  {
    id: "year-ahead",
    title: "Year Ahead Map",
    tagline: "12-month energetic map",
    description:
      "A future module that maps the main energetic themes for the next 12 months around love, work and inner growth.",
    status: "coming_soon",
    ctaLabel: "Coming soon",
    badge: "Soon",
  },
];

export default function DashboardPage() {
  const { user, isLoaded } = useUser();
  const firstName = user?.firstName;

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-4">
        <div className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-200">
          Mystic Insights
        </div>
        <UserButton afterSignOutUrl="/" />
      </header>

      <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-10">
        {/* Welcome / context */}
        <section className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.2em] text-purple-200">
              Sanctuary
            </p>
            <h1 className="text-3xl font-semibold text-white">
              {isLoaded && firstName
                ? `Welcome back, ${firstName}.`
                : "Welcome back to your sanctuary."}
            </h1>
            <p className="text-slate-300 text-sm">
              This is your private hub for personalized esoteric readings.
              Start with your <span className="font-semibold">Numerology Snapshot</span>,
              and later you&apos;ll see more modules unlock here as we build them.
            </p>
          </div>
        </section>

        {/* Modules section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-semibold text-white">
                What do you want to explore today?
              </h2>
              <p className="text-sm text-slate-400">
                Choose a module. Only the Numerology Snapshot is active now.
                The others are drafts for future tools.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {MODULES.map((module) => {
              const isActive = module.status === "active";

              return (
                <div
                  key={module.id}
                  className={`relative flex flex-col justify-between rounded-2xl border bg-white/5 p-5 transition ${
                    isActive
                      ? "border-white/10 hover:border-violet-400/70 hover:bg-violet-500/5"
                      : "border-white/5 opacity-70"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold text-white">
                        {module.title}
                      </h3>
                      {module.badge && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                            isActive
                              ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/60"
                              : "bg-slate-700/60 text-slate-200 border border-slate-500/60"
                          }`}
                        >
                          {module.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                      {module.tagline}
                    </p>
                    <p className="text-sm text-slate-300">
                      {module.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between pt-3">
                    {isActive && module.href ? (
                      <Link
                        href={module.href}
                        className="inline-flex items-center justify-center rounded-full bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-violet-500/30 transition hover:bg-violet-500"
                      >
                        {module.ctaLabel}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="inline-flex items-center justify-center rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-slate-400"
                      >
                        {module.ctaLabel}
                      </button>
                    )}

                    {!isActive && (
                      <span className="text-[11px] text-slate-500 text-right">
                        Not active yet. We&apos;ll hook this to a backend
                        workflow later.
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Reports section – still empty state for now */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">Your readings</h2>
          </div>

          <div className="grid min-h-[200px] place-items-center rounded-2xl border border-dashed border-white/15 bg-white/5 px-8 py-10 text-center text-slate-300">
            <div className="space-y-2 max-w-md">
              <p className="text-lg font-medium text-white">
                No saved readings yet
              </p>
              <p className="text-sm">
                Your Numerology Snapshot and other future reports will be saved
                here once you generate them while logged in.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
