import React from "react";
import { Link } from "react-router-dom";
export default function NotOpen() {
 return (
   <section className="mx-auto my-16 max-w-xl px-6 py-10 text-center">
     <h1 className="font-display text-3xl font-semibold text-white">Not available yet</h1>
     <p className="mt-4 text-slate-300">This MyMedSpeed service is in development and is not open to the public.</p>
     <Link to="/" className="mt-6 inline-flex min-h-[48px] items-center rounded-xl bg-cyan-400 px-5 font-semibold text-slate-950">Back to MyMedSpeed</Link>
   </section>
 );
}
