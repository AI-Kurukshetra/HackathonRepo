import Link from "next/link";
import { SiteHeader } from "@/components/marketing/site-header";
import {
  ArrowRight,
  BadgeCheck,
  BookOpenText,
  CircleDashed,
  Coins,
  Compass,
  FileBarChart2,
  FlaskConical,
  HeartHandshake,
  Hexagon,
  Layers3,
  LockKeyhole,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserRoundCog,
} from "lucide-react";

const highlights = [
  {
    icon: HeartHandshake,
    title: "Operational command",
    copy: "One cloud workflow for scheduling, charting, billing, and patient communication."
  },
  {
    icon: Coins,
    title: "AI by design",
    copy: "Draft SOAP notes, summarize visits, and surface next-step suggestions from the same encounter."
  },
  {
    icon: MessagesSquare,
    title: "Security first",
    copy: "Role-aware access, audit logging, and RLS-ready data architecture for ambulatory care."
  }
];

const advancedFeatureRows = [
  ["AI-Powered Clinical Documentation", "Auto-generate structured notes from voice or text and reduce documentation burden.", "Innovative"],
  ["Predictive Patient Risk", "Identify higher-risk patients and support earlier interventions with ML-assisted insights.", "Innovative"],
  ["Intelligent Scheduling", "Optimize provider utilization, reduce gaps, and improve patient access.", "Important"],
  ["Real-Time Interoperability Hub", "FHIR-aligned exchange with labs, hospitals, and external providers.", "Important"],
  ["Voice-Activated Workflows", "Navigation, capture, and task execution through voice-first interaction patterns.", "Innovative"],
  ["Telehealth Integration", "Virtual visits, remote monitoring, and EHR-connected telehealth workflows.", "Important"],
  ["Automated Prior Authorization", "Reduce admin burden with AI-assisted payer workflows.", "Important"],
  ["Population Health Management", "Registry tracking, cohort analysis, and care gap intervention programs.", "Important"]
];

const whyPoints = [
  {
    icon: Layers3,
    title: "Unified operations",
    copy: "One platform across clinical workflows, revenue operations, and patient engagement."
  },
  {
    icon: Sparkles,
    title: "AI-native by design",
    copy: "Clinical intelligence lives inside the encounter instead of being bolted on after the fact."
  },
  {
    icon: LockKeyhole,
    title: "Resilient foundation",
    copy: "Modern cloud architecture with role-aware controls, audit trails, and reliable uptime patterns."
  },
  {
    icon: BadgeCheck,
    title: "Measured progress",
    copy: "Built to improve care team satisfaction, throughput, and operational consistency over time."
  }
];

const resourceCards = [
  {
    label: "Guide",
    title: "How ambulatory teams reduce charting drag with AI assistance",
    icon: BookOpenText
  },
  {
    label: "Ops brief",
    title: "Five ways to prevent claim leakage before denial management begins",
    icon: FileBarChart2
  },
  {
    label: "Care model",
    title: "Designing lower-friction clinical workflows for modern outpatient care",
    icon: Stethoscope
  },
  {
    label: "Playbook",
    title: "Patient communication patterns that improve engagement and follow-through",
    icon: Compass
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-transparent text-slate-950">
      <SiteHeader />

      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#3f2a78_0%,#1f4b8f_45%,#0f766e_100%)] px-4 pb-20 pt-20 text-white md:px-8 md:pb-24 md:pt-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.14),transparent_22%),radial-gradient(circle_at_82%_18%,rgba(255,166,76,0.18),transparent_18%),linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0))]" />
        <div className="hero-outline -left-24 top-28 h-[22rem] w-[22rem]" />
        <div className="hero-outline right-[8%] top-[-8rem] h-[28rem] w-[28rem]" />
        <div className="hero-outline right-[-8rem] top-52 h-[18rem] w-[18rem]" />
        <div className="hero-outline bottom-[-10rem] left-[-2rem] h-[22rem] w-[14rem] rounded-[8rem]" />

        <div className="hero-orb left-6 top-80 h-32 w-32" />
        <div className="hero-orb bottom-24 left-44 h-16 w-16" />
        <div className="hero-orb right-44 top-56 h-24 w-24" />
        <div className="hero-orb right-20 top-32 h-12 w-12" />

        <div className="relative mx-auto max-w-6xl text-center">
          <div className="mx-auto flex max-w-max items-center gap-4">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/5">
              <CircleDashed className="h-10 w-10 text-[#73f0e0]" strokeWidth={1.6} />
              <Sparkles className="absolute h-4 w-4 text-[#ffd089]" />
            </div>
            <div className="text-left">
              <p className="text-[0.7rem] uppercase tracking-[0.42em] text-[#d7d2ff]">AI-native care cloud</p>
              <p className="text-5xl font-light tracking-[0.12em] text-white md:text-6xl">AURELIA</p>
            </div>
          </div>

          <h1 className="mx-auto mt-12 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white md:text-6xl">
            Reimagine the EHR.
            <br />
            Restore the Clinic.
          </h1>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-8 text-[#edf4ff] md:text-[1.2rem]">
            Aurelia is a modern ambulatory platform that brings together clinical work, revenue cycle operations, and
            patient engagement in one AI-shaped workflow, with a different visual identity and a cleaner operating
            rhythm than traditional healthcare software.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-3 rounded-full border-2 border-[#ffd089] bg-white/6 px-7 py-4 text-lg font-extrabold text-[#fff2cf] transition hover:bg-[#ffd089] hover:text-[#2b2157]"
            >
              Explore the Platform
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/medical-records"
              className="inline-flex items-center rounded-full border border-white/20 bg-[#ffffff14] px-7 py-4 text-base font-bold text-white transition hover:bg-white/10"
            >
              View AI Charting
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-transparent px-4 py-14 md:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#fff9ef_0%,#eef3ff_100%)] shadow-[0_20px_45px_rgba(29,36,66,0.05)]">
          <div className="grid gap-8 px-6 py-10 md:grid-cols-[320px_1fr] md:px-12 md:py-14">
            <div className="flex items-center justify-center">
              <div className="flex h-44 w-44 flex-col items-center justify-center rounded-full border-[8px] border-[#ffb357]/25 bg-[radial-gradient(circle_at_top,rgba(255,166,76,0.18),rgba(93,52,242,0.05)_60%)] text-center shadow-inner">
                <p className="max-w-[9rem] text-base font-extrabold leading-6 text-[#33415f]">
                  Most Adaptive Practice Platform
                </p>
                <div className="mt-3 rounded-full bg-[#3f2a78] px-5 py-2 text-3xl font-extrabold tracking-tight text-white">
                  2026
                </div>
                <BadgeCheck className="mt-3 h-6 w-6 text-[#ff9d5c]" />
              </div>
            </div>

            <div className="flex items-center">
              <div className="max-w-2xl">
                <h2 className="text-[1.8rem] font-extrabold leading-tight text-[#24385b] md:text-[2.35rem]">
                  Recognized for momentum in modern ambulatory care operations.
                </h2>
                <p className="mt-5 text-base leading-7 text-slate-600 md:text-[1.05rem]">
                  A signal of meaningful year-over-year gains in care-team usability, operational clarity, and
                  practice partnership across the platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#ffffff_0%,#f6f8ff_100%)] px-4 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-extrabold uppercase tracking-[0.34em] text-[#5d34f2]">Why teams switch</p>
            <h2 className="mt-6 text-[2rem] font-extrabold leading-tight text-[#24385b] md:text-[3rem]">
              One workflow. One platform.
              <br />
              A better clinic rhythm.
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {highlights.map(({ icon: Icon, title, copy }) => (
              <article key={title} className="flex flex-col items-center text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#f1edff] text-[#5d34f2] shadow-[0_18px_40px_rgba(93,52,242,0.10)]">
                  <Icon className="h-10 w-10 stroke-[1.8]" />
                </div>
                <h3 className="mt-8 text-[1.4rem] font-extrabold text-[#24385b] md:text-[1.6rem]">{title}</h3>
                <p className="mt-4 max-w-sm text-[0.98rem] leading-7 text-slate-600">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f3eb] px-4 py-16 md:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.32em] text-[#5d34f2]">Built for ambulatory care</p>
            <h2 className="mt-4 text-[1.9rem] font-extrabold leading-tight text-[#24385b] md:text-[2.6rem]">
              Designed for the way modern outpatient practices actually operate.
            </h2>
            <p className="mt-5 text-[1rem] leading-8 text-slate-600">
              Traditional EHRs were built to record care, not to run a practice. Aurelia rethinks the workflow around
              the visit itself, embedding automation, guidance, and coordination so more gets done during clinic hours
              and less spills into evenings.
            </p>
            <Link
              href="/dashboard"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#5d34f2] bg-[#221a47] px-6 py-3 text-[1rem] font-extrabold text-white transition hover:bg-[#171233]"
            >
              Experience Aurelia
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-[2rem] bg-white p-8 shadow-[0_20px_50px_rgba(36,56,91,0.08)]">
            <div className="relative mx-auto flex min-h-[22rem] max-w-[28rem] items-center justify-center overflow-hidden rounded-[1.5rem] bg-[linear-gradient(135deg,#f4eeff_0%,#eef8f6_100%)]">
              <div className="absolute left-6 top-10 h-32 w-32 rounded-full bg-[#73f0e0]/25" />
              <div className="absolute right-8 top-16 h-36 w-36 rounded-full bg-[#5d34f2]/10" />
              <div className="absolute bottom-6 left-16 h-28 w-28 rounded-full bg-[#ffb357]/20" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="flex h-28 w-28 items-center justify-center rounded-[2rem] bg-[#1f4b8f] text-white shadow-[0_18px_35px_rgba(31,75,143,0.25)]">
                  <UserRoundCog className="h-12 w-12" />
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[Stethoscope, FlaskConical, ShieldCheck].map((Icon, index) => (
                    <div
                      key={index}
                      className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#5d34f2] shadow-sm"
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#1f2945] px-4 py-16 text-white md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="mx-auto max-w-3xl text-[2rem] font-extrabold leading-tight md:text-[3rem]">
            Measurable impact for your practice
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              ["14,000", "hours saved annually with AI-assisted charting and workflow support"],
              ["$1M", "potential revenue uplift through cleaner coding and faster claim readiness"],
              [">10%", "capacity improvement with better scheduling and intake coordination"]
            ].map(([value, label]) => (
              <article key={label} className="px-4">
                <p className="text-5xl font-extrabold tracking-tight text-white">{value}</p>
                <p className="mx-auto mt-4 max-w-xs text-[0.98rem] leading-8 text-[#d4dbef]">{label}</p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-xl text-sm italic leading-7 text-[#c4cee6]">
            Example modeled on a 10-provider ambulatory practice using AI clinical assistants, improved coding support,
            and stronger insurance readiness workflows.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f3eb] px-4 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-[2rem] font-extrabold text-[#24385b] md:text-[3rem]">Why Nimbus Health?</h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[1rem] leading-8 text-slate-600">
                Nimbus reinvents the EHR foundation so practices can unify work, get more done during the encounter,
                and return more time back to care teams and patients.
              </p>
              <div className="mt-6 space-y-5">
                {whyPoints.map(({ icon: Icon, title, copy }) => (
                  <div key={title} className="flex gap-4">
                    <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#ede7ff] text-[#5d34f2]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-[0.98rem] leading-8 text-slate-600">
                      <span className="font-extrabold text-[#24385b]">{title}:</span> {copy}
                    </p>
                  </div>
                ))}
              </div>
              <Link
                href="/dashboard"
                className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#5d34f2] bg-[#221a47] px-6 py-3 text-[1rem] font-extrabold text-white transition hover:bg-[#171233]"
              >
                Explore solutions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex justify-center">
              <div className="flex h-[20rem] w-[20rem] items-center justify-center rounded-[2rem] bg-white shadow-[0_20px_50px_rgba(36,56,91,0.08)]">
                <div className="text-center">
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#5d34f2] text-white">
                    <Hexagon className="h-9 w-9 fill-[#ffb357] text-[#ffb357]" />
                  </div>
                  <p className="mt-5 text-[2rem] font-extrabold tracking-tight text-[#24385b]">Nimbus</p>
                  <p className="text-[2rem] font-extrabold tracking-tight text-slate-500">Health</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-[2rem] font-extrabold text-[#24385b] md:text-[3rem]">Resources you can use</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {resourceCards.map(({ label, title, icon: Icon }) => (
              <article key={title} className="overflow-hidden rounded-[1.5rem] bg-[#2b2f47] shadow-[0_20px_45px_rgba(36,56,91,0.12)]">
                <div className="flex h-44 items-center justify-center bg-[linear-gradient(135deg,#eff3ff_0%,#fff5e8_100%)] text-[#5d34f2]">
                  <div className="flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-white shadow-sm">
                    <Icon className="h-9 w-9" />
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-xs font-extrabold uppercase tracking-[0.26em] text-[#73f0e0]">{label}</p>
                  <h3 className="mt-3 text-[1.2rem] font-extrabold leading-8 text-white">{title}</h3>
                  <Link
                    href="/dashboard"
                    className="mt-5 inline-flex items-center gap-2 text-[0.98rem] font-extrabold text-[#73f0e0]"
                  >
                    Read more
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-3 rounded-full border border-[#5d34f2] bg-[#221a47] px-7 py-3 text-[1rem] font-extrabold text-white transition hover:bg-[#171233]"
            >
              Explore knowledge center
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-[#1f2945] text-white">
        <div className="relative overflow-hidden px-4 py-16 md:px-8 md:py-20">
          <div className="hero-outline left-[-6rem] top-0 h-[18rem] w-[18rem]" />
          <div className="hero-outline right-[10%] top-[-5rem] h-[20rem] w-[20rem]" />
          <div className="hero-orb right-40 top-40 h-24 w-24" />
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <h2 className="mx-auto max-w-3xl text-[2rem] font-extrabold leading-tight md:text-[3rem]">
                Join us in shaping the future of ambulatory healthcare.
              </h2>
              <Link
                href="/dashboard"
                className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#73f0e0] px-7 py-3 text-[1rem] font-extrabold text-white transition hover:bg-white/10"
              >
                Talk to an expert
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
                  href="/dashboard"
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
    </main>
  );
}
