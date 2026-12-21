import React from "react";

const OPTIONS = [
  { value: "all", label: "Everyone" },
  { value: "individual", label: "For individuals" },
  { value: "organisation", label: "For organisations" },
];

export default function AudienceSwitch({ value, onChange }) {
  return (
    <div
      role="group"
      aria-label="Filter the directory by audience"
      className="inline-flex flex-wrap gap-1 rounded-full border border-white/10 bg-slate-950/60 p-1"
    >
      {OPTIONS.map((option) => {
        const active = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              active
                ? "bg-white/10 text-white"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}