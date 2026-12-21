import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, MapPin } from "lucide-react";

function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function excerpt(text = "", limit = 116) {
  return text.length > limit ? `${text.slice(0, limit).trimEnd()}…` : text;
}

export default function DirectoryCard({ listing }) {
  return (
    <Link
      to={`/directory/${listing.id}`}
      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-cyan-300/40 hover:bg-white/[0.06]"
    >
      <div className="flex items-start gap-3">
        <span className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/15 text-sm font-semibold text-cyan-100">
          {initials(listing.name)}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-base font-semibold text-white">
            {listing.name}
          </h3>
          <p className="truncate text-sm text-slate-400">{listing.profession}</p>
        </div>
        {listing.verified && (
          <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-cyan-100">
            <BadgeCheck className="h-3 w-3" aria-hidden="true" />
            Verified
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px]">
        <span className="rounded-full border border-cyan-300/25 bg-cyan-400/10 px-2.5 py-1 text-cyan-100">
          {listing.specialty}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1 text-slate-300">
          <MapPin className="h-3 w-3" aria-hidden="true" />
          {listing.city ? `${listing.city}, ${listing.province}` : listing.province}
        </span>
        {listing.accepting_new ? (
          <span className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-2.5 py-1 text-emerald-200">
            Accepting new patients
          </span>
        ) : (
          <span className="rounded-full border border-white/10 px-2.5 py-1 text-slate-400">
            Waitlist
          </span>
        )}
      </div>

      {listing.bio && (
        <p className="mt-3 text-sm leading-relaxed text-slate-400">{excerpt(listing.bio)}</p>
      )}

      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-200">
        View profile
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}