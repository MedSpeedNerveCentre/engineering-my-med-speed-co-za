import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { SPECIALTIES } from "@/lib/directoryData";

export default function DirectorySearchBar({
  initialQuery = "",
  initialSpecialty = "all",
  audience = "all",
}) {
  const navigate = useNavigate();
  const [query, setQuery] = useState(initialQuery);
  const [specialty, setSpecialty] = useState(initialSpecialty || "all");

  const handleSubmit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (specialty !== "all") params.set("specialty", specialty);
    if (audience && audience !== "all") params.set("audience", audience);
    const search = params.toString();
    navigate(`/directory${search ? `?${search}` : ""}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-2 backdrop-blur-md sm:flex-row sm:items-center sm:gap-3 sm:p-3"
    >
      <div className="relative flex-1">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <label htmlFor="directory-search" className="sr-only">
          Search the healthcare directory
        </label>
        <input
          id="directory-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name, practice, specialty or city"
          className="h-12 w-full rounded-xl border border-white/10 bg-slate-950/60 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300/50 focus:outline-none"
        />
      </div>

      <div className="sm:w-52">
        <label htmlFor="directory-specialty" className="sr-only">
          Specialty
        </label>
        <select
          id="directory-specialty"
          value={specialty}
          onChange={(event) => setSpecialty(event.target.value)}
          className="h-12 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-sm text-slate-200 focus:border-cyan-300/50 focus:outline-none"
        >
          <option value="all" className="bg-slate-900 text-slate-100">
            All specialties
          </option>
          {SPECIALTIES.map((item) => (
            <option key={item} value={item} className="bg-slate-900 text-slate-100">
              {item}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="h-12 rounded-xl bg-cyan-400 px-6 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
      >
        Search
      </button>
    </form>
  );
}