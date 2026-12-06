import React from "react";

export default function LandingBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-slate-950" />

      <div className="absolute -top-52 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[130px]" />
      <div className="absolute -bottom-64 -left-40 h-[30rem] w-[30rem] rounded-full bg-blue-600/20 blur-[130px]" />
      <div className="absolute -right-44 top-1/3 h-[26rem] w-[26rem] rounded-full bg-teal-400/10 blur-[120px]" />

      <svg className="absolute inset-0 h-full w-full text-slate-100" fill="none">
        <defs>
          <pattern id="landing-grid" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M56 0H0V56" stroke="currentColor" strokeWidth="1" />
          </pattern>
          <radialGradient id="landing-grid-fade" cx="50%" cy="32%" r="72%">
            <stop offset="0%" stopColor="white" stopOpacity="0.06" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="landing-grid-mask">
            <rect width="100%" height="100%" fill="url(#landing-grid-fade)" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#landing-grid)" mask="url(#landing-grid-mask)" />
      </svg>

      <svg
        viewBox="0 0 1200 260"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-1/2 h-56 w-full -translate-y-1/2 text-cyan-400"
        fill="none"
      >
        <path
          className="landing-draw"
          d="M0 130H420l20 0 12-92 18 170 18-130 12 50H700l16 0 12-78 18 148 18-108 12 38H1200"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          className="landing-draw"
          d="M0 130H420l20 0 12-92 18 170 18-130 12 50H700l16 0 12-78 18 148 18-108 12 38H1200"
          stroke="currentColor"
          strokeOpacity="0.06"
          strokeWidth="10"
        />
      </svg>
    </div>
  );
}