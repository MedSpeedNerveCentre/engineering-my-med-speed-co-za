import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { ACCESS_ROLES } from "@/lib/directoryData";
import { CheckCircle2, Loader2, Lock } from "lucide-react";

const EMPTY = {
  name: "",
  email: "",
  role: "individual",
  organisation: "",
  message: "",
};

export default function RequestAccess() {
  const [searchParams] = useSearchParams();
  const listing = searchParams.get("listing") || "";
  const [form, setForm] = useState(EMPTY);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const update = (field) => (event) =>
    setForm((previous) => ({ ...previous, [field]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await base44.entities.AccessRequest.create({
        ...form,
        context: listing ? `Directory introduction: ${listing}` : "Private preview access",
        status: "new",
      });
      setSent(true);
    } catch (err) {
      setError(err?.message || "Your request could not be sent. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-12">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-400/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-100 sm:text-[11px]">
            <Lock className="h-3 w-3" aria-hidden="true" />
            Registration closed
          </span>
          <h1 className="font-display mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            Request an invitation
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            MyMedSpeed is in a restricted private preview. There is no public sign-up and no public
            posting: accounts are created by the team after a request is reviewed.
          </p>

          <ul className="mt-6 space-y-3 text-sm text-slate-400">
            <li className="flex gap-3">
              <span className="font-display text-xs font-semibold text-cyan-200">01</span>
              <span>Tell us who you are and what you need from the directory.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-display text-xs font-semibold text-cyan-200">02</span>
              <span>The MedSpeed team reviews the request against the preview scope.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-display text-xs font-semibold text-cyan-200">03</span>
              <span>If it fits, you receive an invitation and can sign in.</span>
            </li>
          </ul>

          <p className="mt-6 text-sm text-slate-400">
            Already invited?{" "}
            <Link to="/login" className="font-medium text-cyan-200 hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
          {sent ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-300" aria-hidden="true" />
              <h2 className="font-display mt-4 text-xl font-semibold text-white">
                Request received
              </h2>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
                Thank you, {form.name.split(" ")[0] || "there"}. The team will review your request
                and reply to {form.email}. Registration stays closed until an invitation is issued.
              </p>
              <Link
                to="/directory"
                className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/15 px-5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
              >
                Browse the directory meanwhile
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {listing && (
                <p className="rounded-xl border border-cyan-300/25 bg-cyan-400/10 px-3 py-2 text-xs text-cyan-100">
                  Introduction request for {listing}
                </p>
              )}

              {error && (
                <p className="rounded-xl border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-200">
                  {error}
                </p>
              )}

              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Full name
                </label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={update("name")}
                  className="h-12 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300/50 focus:outline-none"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={update("email")}
                  className="h-12 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300/50 focus:outline-none"
                  placeholder="you@example.com"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="role" className="mb-1.5 block text-xs font-medium text-slate-300">
                    I am a
                  </label>
                  <select
                    id="role"
                    value={form.role}
                    onChange={update("role")}
                    className="h-12 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-sm text-slate-200 focus:border-cyan-300/50 focus:outline-none"
                  >
                    {ACCESS_ROLES.map((option) => (
                      <option
                        key={option.value}
                        value={option.value}
                        className="bg-slate-900 text-slate-100"
                      >
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="organisation"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Organisation <span className="text-slate-500">(optional)</span>
                  </label>
                  <input
                    id="organisation"
                    value={form.organisation}
                    onChange={update("organisation")}
                    className="h-12 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300/50 focus:outline-none"
                    placeholder="Practice or company"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-slate-300">
                  What do you need? <span className="text-slate-500">(optional)</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={update("message")}
                  className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300/50 focus:outline-none"
                  placeholder="A specialty, a city, or how you would use the directory"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300 disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {submitting ? "Sending request…" : "Send request"}
              </button>

              <p className="text-xs leading-relaxed text-slate-500">
                This form requests an invitation. It does not create an account, and it does not
                publish anything.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}