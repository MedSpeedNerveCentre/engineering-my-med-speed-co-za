import React from "react";

export default function SeeYouSoon() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-slate-950 text-slate-50">
      {/* ambient glow */}
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-teal-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-56 -right-24 h-[26rem] w-[26rem] rounded-full bg-sky-500/10 blur-3xl" />

      {/* header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-6 sm:px-10">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-500/15 ring-1 ring-inset ring-teal-400/30">
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-teal-300" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M3 12h4l2.5-6 3.5 12 2.5-7 2 1h4" />
            </svg>
          </div>
          <span className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-200">
            MedSpeed
          </span>
        </div>
        <span className="rounded-full border border-slate-700/80 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
          Temporary notice
        </span>
      </header>

      {/* main */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-2xl text-center">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/60 px-4 py-1.5 text-xs font-medium text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-400" />
            </span>
            Site update in progress
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            See You Soon
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Our site is briefly offline while we prepare something better. Thank you for your
            patience, we look forward to welcoming you back shortly.
          </p>

          <svg
            viewBox="0 0 400 40"
            className="mx-auto mt-12 h-10 w-full max-w-sm text-teal-400/70"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M0 20h120l8-14 8 28 8-14h120" />
            <path d="M264 20h136" />
          </svg>
        </div>
      </main>

      {/* footer */}
      <footer className="relative z-10 border-t border-slate-800/70 px-6 py-6 sm:px-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <span>EngineeringMyMedSpeed.co.za</span>
          <span>© 2026 MedSpeed</span>
        </div>
      </footer>
    </div>
  );
}