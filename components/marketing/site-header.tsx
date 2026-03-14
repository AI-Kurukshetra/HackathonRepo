"use client";

import { useState } from "react";
import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BookOpenText,
  ChevronDown,
  FileBarChart2,
  FlaskConical,
  Grid2x2Plus,
  Hexagon,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UsersRound
} from "lucide-react";

type MenuKey = "solutions" | "knowledge" | "about" | null;

const solutionGroups: Array<{
  title: string;
  items: string[];
}> = [
  {
    title: "Clinical systems",
    items: ["EHR workspace", "Clinical assist", "Document hub", "Telehealth"]
  },
  {
    title: "Revenue operations",
    items: ["Practice finance", "Claims intelligence", "Health pay", "Eligibility"]
  },
  {
    title: "Patient experience",
    items: ["Patient connect", "Portal messaging", "Care outreach", "Population health"]
  },
  {
    title: "Analytics",
    items: ["Insights", "Practice analytics", "Quality metrics", "Interoperability"]
  }
];

const knowledgeGroups: Array<{
  title: string;
  items: string[];
  icon: typeof BookOpenText;
}> = [
  {
    title: "Resource formats",
    items: ["Guides", "Case studies", "Playbooks", "Webinars", "Checklists"],
    icon: BookOpenText
  },
  {
    title: "Topics",
    items: ["AI in practice", "Revenue cycle", "Cybersecurity", "Patient engagement", "Regulatory readiness"],
    icon: FileBarChart2
  }
];

const aboutItems: Array<{
  title: string;
  blurb: string;
  icon: typeof UsersRound;
}> = [
  {
    title: "Company story",
    blurb: "How Nimbus approaches product, practice transformation, and long-term care operations.",
    icon: Sparkles
  },
  {
    title: "Leadership",
    blurb: "Meet the team shaping AI-native ambulatory systems and resilient infrastructure.",
    icon: UsersRound
  },
  {
    title: "Trust and certification",
    blurb: "Security posture, architecture choices, and operating standards for healthcare delivery.",
    icon: ShieldCheck
  }
];

function NavButton({
  active,
  label,
  onEnter
}: {
  active: boolean;
  label: string;
  onEnter: () => void;
}) {
  return (
    <button
      className={`inline-flex items-center gap-2 text-[0.98rem] font-extrabold transition ${
        active ? "text-[#5d34f2]" : "text-slate-950 hover:text-[#5d34f2]"
      }`}
      onMouseEnter={onEnter}
      onFocus={onEnter}
      type="button"
    >
      {label}
      <ChevronDown className="h-4 w-4" />
    </button>
  );
}

export function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const pathname = usePathname();

  return (
    <>
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-end gap-5 px-4 py-4 text-[0.9rem] font-semibold text-slate-600 md:px-8">
          <Search className="h-4 w-4 text-slate-500" />
          <Link href="/login" className="transition hover:text-slate-950">
            Login
          </Link>
          <a href="#support" className="transition hover:text-slate-950">
            Support
          </a>
          <a href="#events" className="transition hover:text-slate-950">
            Events
          </a>
          <a href="#careers" className="transition hover:text-slate-950">
            Careers
          </a>
          <a href="#contact" className="transition hover:text-slate-950">
            Contact
          </a>
          <div className="flex items-center gap-2 font-medium text-slate-500">
            <Phone className="h-4 w-4" />
            <span>877-932-6301</span>
          </div>
        </div>
      </div>

      <header
        className="relative z-40 border-b border-slate-200 bg-white"
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-5 md:px-8">
          <Link href="/" className="flex items-center gap-4">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#5d34f2]">
              <div className="absolute h-10 w-10 rounded-full border-[7px] border-white border-r-transparent" />
              <Hexagon className="absolute h-5 w-5 fill-[#ff9d5c] text-[#ff9d5c]" />
            </div>
            <div className="leading-none">
              <p className="text-[11px] uppercase tracking-[0.34em] text-[#5d34f2]">NextGen</p>
              <p className="mt-1 text-[2.1rem] font-extrabold tracking-tight text-slate-700">Nimbus Health</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-10 xl:flex">
            <NavButton active={openMenu === "solutions"} label="Solutions" onEnter={() => setOpenMenu("solutions")} />
            <NavButton active={openMenu === "knowledge"} label="Knowledge Studio" onEnter={() => setOpenMenu("knowledge")} />
            <NavButton active={openMenu === "about"} label="About NextGen" onEnter={() => setOpenMenu("about")} />
            <Link
              href={"/marketplace" as Route}
              className={`text-[0.98rem] font-extrabold transition ${
                pathname === "/marketplace" ? "text-[#5d34f2]" : "text-slate-950 hover:text-[#5d34f2]"
              }`}
            >
              Marketplace
            </Link>
          </nav>

          <Link
            href={"/dashboard" as Route}
            className="inline-flex items-center gap-3 rounded-full border-2 border-[#8a52ff] bg-[#211a47] px-6 py-4 text-lg font-extrabold text-white transition hover:bg-[#191237]"
          >
            Start a Demo
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        {openMenu ? (
          <div className="absolute inset-x-0 top-full hidden border-t border-slate-200 bg-white/95 shadow-[0_24px_60px_rgba(36,56,91,0.12)] backdrop-blur xl:block">
            <div className="mx-auto max-w-7xl px-8 py-7">
              {openMenu === "solutions" ? (
                <div className="grid gap-6 xl:grid-cols-[280px_1fr]">
                  <div className="rounded-[1.5rem] bg-[linear-gradient(145deg,#2b2157_0%,#184a86_55%,#0c7b73_100%)] p-5 text-white">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                      <Grid2x2Plus className="h-7 w-7" />
                    </div>
                    <p className="mt-5 text-xs uppercase tracking-[0.28em] text-[#d8cfff]">Featured platform</p>
                    <h3 className="mt-3 text-2xl font-extrabold">Aurelia Suite</h3>
                    <p className="mt-3 text-sm leading-7 text-[#e6eeff]">
                      AI-shaped care operations for clinical teams, practice finance, and patient engagement.
                    </p>
                    <Link
                      href={"/dashboard" as Route}
                      className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-extrabold text-white"
                    >
                      Learn more
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {solutionGroups.map((group) => (
                      <div key={group.title}>
                        <h3 className="text-[1.02rem] font-extrabold text-[#1f2945]">{group.title}</h3>
                        <ul className="mt-4 space-y-3 text-[0.95rem] text-slate-600">
                          {group.items.map((item) => (
                            <li key={item} className="leading-6 transition hover:text-[#5d34f2]">
                              <a href="#">{item}</a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {openMenu === "knowledge" ? (
                <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
                  {knowledgeGroups.map(({ title, items, icon: Icon }) => (
                    <div key={title} className="rounded-[1.5rem] bg-[#f8f7ff] p-6">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#5d34f2] shadow-sm">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="text-[1.4rem] font-extrabold text-[#1f2945]">{title}</h3>
                      </div>
                      <ul className="mt-5 space-y-3 text-[0.95rem] text-slate-600">
                        {items.map((item) => (
                          <li key={item} className="leading-6 transition hover:text-[#5d34f2]">
                            <a href="#">{item}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : null}

              {openMenu === "about" ? (
                <div className="mx-auto max-w-3xl rounded-[1.75rem] bg-[#fff9ef] p-7">
                  <h3 className="text-[2rem] font-extrabold text-[#1f2945]">About Nimbus</h3>
                  <div className="mt-6 grid gap-5 md:grid-cols-3">
                    {aboutItems.map(({ title, blurb, icon: Icon }) => (
                      <div key={title} className="rounded-[1.25rem] bg-white p-5 shadow-sm">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ede7ff] text-[#5d34f2]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h4 className="mt-4 text-[1.02rem] font-extrabold text-[#1f2945]">{title}</h4>
                        <p className="mt-2 text-[0.92rem] leading-7 text-slate-600">{blurb}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
