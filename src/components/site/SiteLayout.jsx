import React from "react";
import { Outlet } from "react-router-dom";
import LandingBackdrop from "@/components/landing/LandingBackdrop";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

export default function SiteLayout() {
  return (
    <div className="relative min-h-screen bg-slate-950 font-body text-slate-100">
      <LandingBackdrop />
      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}