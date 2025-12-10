"use client";

import Link from "next/link";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/nextjs";
import { Moon, Sparkles, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-purple-950 px-6 py-16 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(147,51,234,0.18),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(236,72,153,0.16),transparent_30%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0)_40%)]" />

      <main className="relative z-10 flex max-w-4xl flex-col items-center gap-8 text-center">
        <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur">
          <Sparkles className="h-5 w-5 text-purple-300" />
          <span className="text-sm text-purple-100">Cosmic guidance, reimagined</span>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-bold leading-tight text-transparent sm:text-5xl md:text-6xl bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text">
            Unlock Your Cosmic Path
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-200">
            Ancient wisdom meets modern AI to reveal your destiny.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <SignedOut>
            <SignInButton forceRedirectUrl="/dashboard">
              <button className="group relative overflow-hidden rounded-full bg-violet-600 px-8 py-3 text-lg font-semibold transition hover:scale-[1.02] hover:bg-violet-500">
                <span className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 opacity-0 blur transition duration-500 group-hover:opacity-60" />
                <span className="relative flex items-center gap-2">
                  Sign In to Start
                  <Star className="h-5 w-5" />
                </span>
              </button>
            </SignInButton>
          </SignedOut>

          {/* AICI SUNT MODIFICARILE PENTRU LOGAT */}
          <SignedIn>
            <div className="flex items-center gap-6">
              <Link
                href="/dashboard"
                className="group relative overflow-hidden rounded-full bg-violet-600 px-8 py-3 text-lg font-semibold transition hover:scale-[1.02] hover:bg-violet-500"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 opacity-0 blur transition duration-500 group-hover:opacity-60" />
                <span className="relative flex items-center gap-2">
                  My Account
                  <Star className="h-5 w-5" />
                </span>
              </Link>
              
              {/* UserButton marit cu scale-125 */}
              <div className="scale-125">
                <UserButton afterSignOutUrl="/" />
              </div>
            </div>
          </SignedIn>
        </div>

        <div className="mt-6 flex gap-6 text-slate-300">
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
            <Moon className="h-5 w-5 text-purple-200" />
            <span>Align with lunar insights</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
            <Star className="h-5 w-5 text-pink-200" />
            <span>Personalized stellar guidance</span>
          </div>
        </div>
      </main>
    </div>
  );
}