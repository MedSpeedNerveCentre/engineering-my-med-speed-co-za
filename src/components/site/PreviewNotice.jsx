import React from "react";
import { CheckCircle2, Lock, EyeOff } from "lucide-react";

const OPEN = ["Healthcare E-Directory browsing"];
const PRIVATE = ["AI Coach (invitation-only pilots)", "MedSpeedGO (future phase)"];
const CLOSED = ["Public registration", "Public posting and pulse feed"];

export default function PreviewNotice() {
  return (
    <section
      aria-labelledby="preview-status"
      className="rounded-2xl border border-white/10 bg-slate-950/50 p-5 backdrop-blur-md sm:p-6"
    >
      <h2 id="preview-status" className="font-display text-base font-semibold text-white">
        What is open in this preview
      </h2>
      <p className="mt-1 text-sm text-slate-400">
        One module is available to invited preview users. Everything else stays private until it
        is deliberately opened.
      </p>

      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        <div>
          <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Open
          </h3>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
            {OPEN.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-200">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Private
          </h3>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
            {PRIVATE.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> Closed
          </h3>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
            {CLOSED.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}