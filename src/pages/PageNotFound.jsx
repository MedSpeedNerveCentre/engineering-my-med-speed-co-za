import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export default function PageNotFound() {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "prerender-status-code";
    meta.content = "404";
    document.head.appendChild(meta);
    return () => document.head.removeChild(meta);
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 px-6 text-center text-slate-50">
      <p className="text-sm uppercase tracking-[0.28em] text-slate-400">404</p>
      <h1 className="text-2xl font-semibold text-white sm:text-3xl">This page is unavailable</h1>
      <p className="max-w-md text-sm text-slate-400">
        This page is not part of the private preview. The directory and the ecosystem overview are
        still open to browse.
      </p>
      <Link
        to="/"
        className="mt-2 rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-200 transition-colors hover:border-teal-400/60 hover:text-white"
      >
        Back to MyMedSpeed
      </Link>
    </div>
  );
}