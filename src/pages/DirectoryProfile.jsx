import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { ArrowLeft, BadgeCheck, Languages, Loader2, Lock, MapPin, Video } from "lucide-react";

function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function DirectoryProfile() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [state, setState] = useState("loading");

  useEffect(() => {
    let active = true;
    setState("loading");
    base44.entities.DirectoryListing.get(id)
      .then((record) => {
        if (!active) return;
        if (!record) {
          setState("missing");
          return;
        }
        setListing(record);
        setState("ready");
      })
      .catch(() => {
        if (active) setState("missing");
      });
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (state !== "missing") return;
    const meta = document.createElement("meta");
    meta.name = "prerender-status-code";
    meta.content = "404";
    document.head.appendChild(meta);
    return () => {
      meta.remove();
    };
  }, [state]);

  if (state === "loading") {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="h-6 w-6 animate-spin text-slate-500" aria-hidden="true" />
      </div>
    );
  }

  if (state === "missing") {
    return (
      <div className="mx-auto w-full max-w-2xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-2xl font-semibold text-white">Profile not found</h1>
        <p className="mt-2 text-sm text-slate-400">
          This listing is not part of the preview directory.
        </p>
        <Link
          to="/directory"
          className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-cyan-400 px-5 text-sm font-semibold text-slate-950"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to the directory
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      <Link
        to="/directory"
        className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to the directory
      </Link>

      <div className="mt-5 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <span className="font-display flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/15 text-lg font-semibold text-cyan-100">
            {initials(listing.name)}
          </span>
          <div className="min-w-0">
            <h1 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              {listing.name}
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              {listing.profession}
              {listing.organisation ? ` · ${listing.organisation}` : ""}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
              <span className="rounded-full border border-cyan-300/25 bg-cyan-400/10 px-2.5 py-1 text-cyan-100">
                {listing.specialty}
              </span>
              {listing.verified && (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-2.5 py-1 text-emerald-200">
                  <BadgeCheck className="h-3 w-3" aria-hidden="true" />
                  Reviewed by the team
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1 text-slate-300">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {listing.city ? `${listing.city}, ${listing.province}` : listing.province}
              </span>
            </div>
          </div>
        </div>

        {listing.bio && (
          <p className="mt-6 text-sm leading-relaxed text-slate-300 sm:text-base">{listing.bio}</p>
        )}

        <dl className="mt-6 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
          <div>
            <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              <Languages className="h-3.5 w-3.5" aria-hidden="true" /> Languages
            </dt>
            <dd className="mt-1.5 text-sm text-slate-300">
              {listing.languages?.length ? listing.languages.join(", ") : "Not listed"}
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              <Video className="h-3.5 w-3.5" aria-hidden="true" /> Appointments
            </dt>
            <dd className="mt-1.5 text-sm text-slate-300">
              {listing.modalities?.length ? listing.modalities.join(" · ") : "Not listed"}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Availability
            </dt>
            <dd className="mt-1.5 text-sm text-slate-300">
              {listing.accepting_new ? "Accepting new patients" : "Currently on a waitlist"}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Contact
            </dt>
            <dd className="mt-1.5 text-sm text-slate-300">
              Shared by the team after an introduction
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-6 rounded-3xl border border-cyan-300/25 bg-cyan-400/[0.07] p-5 sm:p-6">
        <h2 className="font-display text-lg font-semibold text-white">Request an introduction</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
          The team makes the introduction and shares contact details directly. Registration is
          closed during the private preview, so there is no public booking or posting here.
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Link
            to={`/access?listing=${encodeURIComponent(listing.name)}`}
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-cyan-400 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
          >
            Request an introduction
          </Link>
          <Link
            to="/login"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 px-5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
          >
            <Lock className="h-4 w-4" aria-hidden="true" />
            Member sign in
          </Link>
        </div>
      </div>
    </div>
  );
}