import React from "react";
import { Link } from "react-router-dom";
import { Lock } from "lucide-react";
import Image from "@/components/ui/image";

const HERO_IMAGE = "https://media.base44.com/images/public/6b113a5d315012a37b4de468/6abe2dceb86fedc6a052aab1d443290a_generated_image.png";

export default function Landing() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-12">
      <section className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-400/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-100 sm:text-[11px]">
            <Lock className="h-3 w-3" aria-hidden="true" />
            In development · registration not open
          </span>
          <h1 className="font-display mt-5 text-3xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Care that moves at the{" "}
            <span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text text-transparent">speed of the signal</span>.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            MyMedSpeed is being developed to connect individuals, healthcare organisations and clinicians. Public registration, directory search, bookings and care services are not available yet.
          </p>
          <Link to="/login" className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-cyan-400 px-5 text-sm font-semibold text-slate-950">Sign in</Link>
          <p className="mt-3 text-sm text-slate-400">Existing authorised users only. For public healthcare guidance, visit <a className="text-cyan-200 underline" href="https://www.medspeed.co.za/">MedSpeed.co.za</a>.</p>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-white/10">
          <Image src={HERO_IMAGE} alt="A quiet clinical corridor lit in cyan light, representing the planned MyMedSpeed care network" className="h-56 w-full sm:h-72 lg:h-[24rem]" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-slate-950/80 p-4 backdrop-blur-md">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-200">First planned module</p>
            <p className="font-display mt-1 text-base font-semibold text-white">Healthcare E-Directory</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">In development, not yet open to the public.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
