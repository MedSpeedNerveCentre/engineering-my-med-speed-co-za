import React from "react";
import { Link } from "react-router-dom";
import { LogIn } from "lucide-react";
import EmblemMark from "@/components/landing/EmblemMark";
import LandingBackdrop from "@/components/landing/LandingBackdrop";
import EntryCard from "@/components/landing/EntryCard";

const entries = [
  {
    title: "Sign in",
    description: "Already with MyMedSpeed? Pick up exactly where you left off.",
    action: "Open my dashboard",
    icon: LogIn,
    to: "/login",
    primary: true,
    delayClass: "landing-rise-delay-4",
  },
];

export default function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 font-body text-slate-100">
      <LandingBackdrop />

      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
          <Link to="/" className="flex items-center gap-3">
            <EmblemMark className="h-10 w-10" />
            <span className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-white sm:text-base">
              MyMedSpeed
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="hidden text-xs tracking-wide text-slate-500 sm:block">
              MyMedSpeed
            </span>
            <Link
              to="/login"
              className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-300/50 hover:bg-white/5 hover:text-white"
            >
              Sign in
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-6 pb-16 pt-10 sm:pt-16">
          <div className="mx-auto max-w-3xl text-center">
            <span className="landing-rise landing-rise-delay-1 inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-400/10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-cyan-100">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-300" />
              </span>
              In development · public registration closed
            </span>

            <h1 className="landing-rise landing-rise-delay-2 font-display mt-7 text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
              Care that moves at the{" "}
              <span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text text-transparent">
                speed of the signal
              </span>
              .
            </h1>

            <p className="landing-rise landing-rise-delay-3 mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              MyMedSpeed is being developed to connect individuals, healthcare organisations and clinicians. Public registration is not open yet.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-md gap-5">
            {entries.map((entry) => (
              <EntryCard key={entry.title} {...entry} />
            ))}
          </div>

          <p className="landing-rise landing-rise-delay-6 mt-8 text-center text-sm text-slate-500">
            Existing authorised users may sign in. Public registration is closed.
          </p>
        </main>

        <footer className="border-t border-white/10 px-6 py-6">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
            <span>MyMedSpeed</span>
            <span>© {new Date().getFullYear()} MyMedSpeed</span>
          </div>
        </footer>
      </div>
    </div>
  );
}