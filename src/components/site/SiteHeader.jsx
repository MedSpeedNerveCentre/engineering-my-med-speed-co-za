import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Lock, Menu, X } from "lucide-react";
import EmblemMark from "@/components/landing/EmblemMark";

const NAV = [
  { label: "Directory", to: "/directory" },
  { label: "Ecosystem", to: "/ecosystem" },
  { label: "Request an invitation", to: "/access" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/85 backdrop-blur-md">
      <div className="flex items-center justify-center gap-2 bg-cyan-400/10 px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.18em] text-cyan-100 sm:text-[11px]">
        <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>Private preview · Invitation only · Not published</span>
      </div>

      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" onClick={close} className="flex items-center gap-3">
          <EmblemMark className="h-9 w-9 sm:h-10 sm:w-10" />
          <span className="font-display text-sm font-semibold uppercase tracking-[0.24em] text-white sm:text-base">
            MyMedSpeed
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="hidden rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-300/50 hover:bg-white/5 hover:text-white sm:inline-flex"
          >
            Sign in
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-slate-200 transition-colors hover:bg-white/5 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-white/10 bg-slate-950/95 px-4 pb-4 pt-2 md:hidden"
        >
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={close}
                  className={`flex min-h-[52px] items-center justify-between rounded-xl px-3 text-base font-medium ${
                    location.pathname === item.to
                      ? "bg-white/10 text-white"
                      : "text-slate-300"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                to="/login"
                onClick={close}
                className="flex min-h-[52px] items-center justify-center rounded-xl bg-cyan-400 text-base font-semibold text-slate-950"
              >
                Sign in
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}