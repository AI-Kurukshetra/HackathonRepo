import type { Route } from "next";
import Link from "next/link";
import { ArrowRight, Hexagon } from "lucide-react";

export function SiteFooter({
  headline = "Join us in shaping the future of ambulatory healthcare.",
  ctaLabel = "Talk to an expert"
}: {
  headline?: string;
  ctaLabel?: string;
}) {
  return (
    <footer className="bg-[#1f2945] text-white">
      <div className="relative overflow-hidden px-4 py-16 md:px-8 md:py-20">
        <div className="hero-outline left-[-6rem] top-0 h-[18rem] w-[18rem]" />
        <div className="hero-outline right-[10%] top-[-5rem] h-[20rem] w-[20rem]" />
        <div className="hero-orb right-40 top-40 h-24 w-24" />
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="mx-auto max-w-3xl text-[2rem] font-extrabold leading-tight md:text-[3rem]">
              {headline}
            </h2>
            <Link
              href={"/dashboard" as Route}
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#73f0e0] px-7 py-3 text-[1rem] font-extrabold text-white transition hover:bg-white/10"
            >
              {ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-16 grid gap-10 border-t border-white/10 pt-12 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-4">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#5d34f2]">
                  <div className="absolute h-9 w-9 rounded-full border-[6px] border-white border-r-transparent" />
                  <Hexagon className="absolute h-4 w-4 fill-[#ffb357] text-[#ffb357]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.32em] text-[#d7d2ff]">NextGen</p>
                  <p className="text-[2rem] font-extrabold leading-none">Nimbus Health</p>
                </div>
              </div>
              <p className="mt-5 text-[1rem] leading-8 text-[#c8d3ee]">
                Reimagine the EHR. Restore the practice.
              </p>
            </div>

            <div>
              <h3 className="text-[1.2rem] font-extrabold text-white">Solutions</h3>
              <ul className="mt-5 space-y-3 text-[0.98rem] text-[#d4dbef]">
                <li>Electronic Health Record</li>
                <li>Clinical Assist</li>
                <li>Health Pay</li>
              </ul>
            </div>

            <div>
              <h3 className="text-[1.2rem] font-extrabold text-white">Platform</h3>
              <ul className="mt-5 space-y-3 text-[0.98rem] text-[#d4dbef]">
                <li>Insights</li>
                <li>Patient Connect</li>
                <li>Secure Cloud</li>
              </ul>
            </div>

            <div>
              <h3 className="text-[1.2rem] font-extrabold text-white">Company</h3>
              <ul className="mt-5 space-y-3 text-[0.98rem] text-[#d4dbef]">
                <li>About Us</li>
                <li>Events</li>
                <li>Leadership</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1.1fr] lg:items-end">
            <p className="text-sm text-[#b8c4e1]">© 2026 Nimbus Health. All rights reserved.</p>
            <div className="rounded-[2rem] bg-white/6 p-8 shadow-[0_15px_35px_rgba(0,0,0,0.12)]">
              <h3 className="max-w-xl text-[1.8rem] font-extrabold leading-tight text-white">
                AI-designed workflows built to automate the modern ambulatory practice.
              </h3>
              <Link
                href={"/dashboard" as Route}
                className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/70 px-6 py-3 text-[1rem] font-extrabold text-white transition hover:bg-white/10"
              >
                Explore the platform
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
