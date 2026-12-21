import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import Image from "@/components/ui/image";
import DirectorySearchBar from "@/components/directory/DirectorySearchBar";
import DirectoryCard from "@/components/directory/DirectoryCard";
import TrustFilterRow from "@/components/directory/TrustFilterRow";
import AudienceSwitch from "@/components/directory/AudienceSwitch";
import { PROVINCES, SPECIALTIES } from "@/lib/directoryData";
import { Loader2, X } from "lucide-react";

const PAGE_SIZE = 12;
const BANNER_IMAGE =
  "https://media.base44.com/images/public/6b113a5d315012a37b4de468/d6b8a8864200473d33e9dd9a6977bec1_generated_image.png";

export default function Directory() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const specialty = searchParams.get("specialty") || "all";
  const province = searchParams.get("province") || "all";
  const verified = searchParams.get("verified") === "1";
  const acceptingNew = searchParams.get("accepting") === "1";
  const audience = searchParams.get("audience") || "all";

  const [items, setItems] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const query = useMemo(() => {
    const next = {};
    if (q) {
      next.$or = [
        { name: { $regex: q, $options: "i" } },
        { profession: { $regex: q, $options: "i" } },
        { organisation: { $regex: q, $options: "i" } },
        { city: { $regex: q, $options: "i" } },
        { specialty: { $regex: q, $options: "i" } },
      ];
    }
    if (specialty !== "all") next.specialty = specialty;
    if (province !== "all") next.province = province;
    if (verified) next.verified = true;
    if (acceptingNew) next.accepting_new = true;
    if (audience !== "all") next.audience = audience;
    return next;
  }, [q, specialty, province, verified, acceptingNew, audience]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    const load = async () => {
      try {
        const [page, count] = await Promise.all([
          base44.entities.DirectoryListing.filter(query, { sort: "name", limit: PAGE_SIZE }),
          base44.entities.DirectoryListing.count(query),
        ]);
        if (!active) return;
        setItems(page.items || []);
        setCursor(page.next_cursor || null);
        setHasMore(Boolean(page.has_more));
        setTotal(count);
        setLoading(false);
      } catch (err) {
        if (!active) return;
        setError("The directory could not be loaded. Please try again.");
        setLoading(false);
      }
    };

    load();
    return () => {
      active = false;
    };
  }, [query]);

  const setFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "all") next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const toggleFlag = (key) => {
    const active = key === "verified" ? verified : acceptingNew;
    setFilter(key, active ? null : "1");
  };

  const loadMore = async () => {
    if (!cursor || loadingMore) return;
    setLoadingMore(true);
    const page = await base44.entities.DirectoryListing.filter(query, {
      sort: "name",
      limit: PAGE_SIZE,
      cursor,
    });
    setItems((previous) => [...previous, ...(page.items || [])]);
    setCursor(page.next_cursor || null);
    setHasMore(Boolean(page.has_more));
    setLoadingMore(false);
  };

  const activeFilters =
    q || specialty !== "all" || province !== "all" || verified || acceptingNew || audience !== "all";

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-14 pt-6 sm:px-6 sm:pb-20 sm:pt-10">
      <div className="relative overflow-hidden rounded-3xl border border-white/10">
        <Image
          src={BANNER_IMAGE}
          alt="Abstract cyan network of connected care providers"
          className="h-40 w-full sm:h-52"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/30" />
        <div className="absolute inset-0 flex flex-col justify-center px-5 sm:px-8">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-200">
            Module 01 · Open in preview
          </span>
          <h1 className="font-display mt-2 text-2xl font-semibold text-white sm:text-4xl">
            Healthcare E-Directory
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
            Reviewed clinicians, practices and services. Contact happens through an introduction
            request, never a public post.
          </p>
        </div>
      </div>

      <div className="mt-6">
        <DirectorySearchBar
          key={`${q}|${specialty}`}
          initialQuery={q}
          initialSpecialty={specialty}
          audience={audience}
        />
      </div>

      <div className="mt-5 space-y-3">
        <AudienceSwitch value={audience} onChange={(value) => setFilter("audience", value)} />
        <TrustFilterRow
          verified={verified}
          acceptingNew={acceptingNew}
          onToggle={toggleFlag}
        />
      </div>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          <button
            type="button"
            onClick={() => setFilter("specialty", "all")}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              specialty === "all"
                ? "border-cyan-300/50 bg-cyan-400/15 text-cyan-100"
                : "border-white/10 text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            All specialties
          </button>
          {SPECIALTIES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter("specialty", item)}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                specialty === item
                  ? "border-cyan-300/50 bg-cyan-400/15 text-cyan-100"
                  : "border-white/10 text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="sm:w-56">
          <label htmlFor="province-filter" className="sr-only">
            Province
          </label>
          <select
            id="province-filter"
            value={province}
            onChange={(event) => setFilter("province", event.target.value)}
            className="h-11 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-sm text-slate-200 focus:border-cyan-300/50 focus:outline-none"
          >
            <option value="all" className="bg-slate-900 text-slate-100">
              All provinces
            </option>
            {PROVINCES.map((item) => (
              <option key={item} value={item} className="bg-slate-900 text-slate-100">
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-400">
          {loading ? "Searching the directory…" : `${total} ${total === 1 ? "profile" : "profiles"} found`}
        </p>
        {activeFilters && (
          <button
            type="button"
            onClick={() => setSearchParams({}, { replace: true })}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:text-white"
          >
            <X className="h-3 w-3" aria-hidden="true" />
            Clear search and filters
          </button>
        )}
      </div>

      {error && (
        <p className="mt-6 rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
          {error}
        </p>
      )}

      {loading && !error && (
        <div className="flex justify-center py-16">
          <Loader2 className="h-6 w-6 animate-spin text-slate-500" aria-hidden="true" />
        </div>
      )}

      {!loading && !error && items.length === 0 && (
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
          <p className="font-display text-base font-semibold text-white">No profiles match yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-400">
            The preview directory is curated and still filling. Try a different specialty or
            province, or request an introduction and the team will find the right person.
          </p>
        </div>
      )}

      {!loading && !error && items.length > 0 && (
        <>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((listing) => (
              <DirectoryCard key={listing.id} listing={listing} />
            ))}
          </div>
          {hasMore && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={loadMore}
                disabled={loadingMore}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/15 px-5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 disabled:opacity-60"
              >
                {loadingMore && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                Load more profiles
              </button>
            </div>
          )}
        </>
      )}

      <p className="mt-10 text-xs leading-relaxed text-slate-500">
        Preview data: profiles in this preview are sample records used to test the module. Every
        listing shown here will be re-reviewed before the directory opens beyond invited users.
      </p>
    </div>
  );
}