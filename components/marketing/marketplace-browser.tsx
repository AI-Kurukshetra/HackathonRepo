"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  CreditCard,
  FileSearch,
  HeartHandshake,
  ImagePlus,
  MessageSquareHeart,
  Mic2,
  MonitorSmartphone,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  WalletCards
} from "lucide-react";

type Category =
  | "Patient access"
  | "Patient engagement"
  | "Clinical documentation"
  | "Revenue cycle"
  | "Telehealth"
  | "Imaging"
  | "Payments"
  | "Security";

type Integration = "Nimbus Core" | "Pulse Portal" | "ClaimsOS" | "Insight Hub";
type SortOption = "name" | "category";

type Solution = {
  id: string;
  name: string;
  vendor: string;
  category: Category;
  integration: Integration;
  blurb: string;
  featured?: boolean;
  icon: typeof Stethoscope;
  accent: string;
};

type Partner = {
  id: string;
  name: string;
  focus: string;
  integration: Integration;
  icon: typeof Stethoscope;
  accent: string;
};

const categories: Category[] = [
  "Patient access",
  "Patient engagement",
  "Clinical documentation",
  "Revenue cycle",
  "Telehealth",
  "Imaging",
  "Payments",
  "Security"
];

const integrations: Integration[] = ["Nimbus Core", "Pulse Portal", "ClaimsOS", "Insight Hub"];

const solutions: Solution[] = [
  {
    id: "sol-001",
    name: "Orbit Access",
    vendor: "Northbeam Labs",
    category: "Patient access",
    integration: "Nimbus Core",
    blurb: "Smart intake, provider-aware scheduling, and waitlist recovery for ambulatory teams.",
    featured: true,
    icon: CalendarClock,
    accent: "from-[#5d34f2] to-[#8e72ff]"
  },
  {
    id: "sol-002",
    name: "CleanClaim Studio",
    vendor: "RevLayer",
    category: "Revenue cycle",
    integration: "ClaimsOS",
    blurb: "Claim readiness guidance, denial prevention, and code-level billing visibility.",
    featured: true,
    icon: CreditCard,
    accent: "from-[#0f766e] to-[#2bd4bd]"
  },
  {
    id: "sol-003",
    name: "Echo Scribe",
    vendor: "ScribeNest",
    category: "Clinical documentation",
    integration: "Nimbus Core",
    blurb: "Ambient note capture that drafts structured visit summaries directly in the chart.",
    featured: true,
    icon: Mic2,
    accent: "from-[#ff9d5c] to-[#ffd08c]"
  },
  {
    id: "sol-004",
    name: "CareBridge Campaigns",
    vendor: "Aster Systems",
    category: "Patient engagement",
    integration: "Pulse Portal",
    blurb: "Automated reminders, forms completion nudges, and multilingual outreach journeys.",
    icon: MessageSquareHeart,
    accent: "from-[#1f4b8f] to-[#5f8fe6]"
  },
  {
    id: "sol-005",
    name: "Visit Window",
    vendor: "HelioCare",
    category: "Telehealth",
    integration: "Nimbus Core",
    blurb: "Telehealth sessions, post-visit handoffs, and documentation continuity in one flow.",
    icon: MonitorSmartphone,
    accent: "from-[#0d8475] to-[#7ef3df]"
  },
  {
    id: "sol-006",
    name: "Image Harbor",
    vendor: "Radiant Cloud",
    category: "Imaging",
    integration: "Insight Hub",
    blurb: "Imaging intake, report routing, and attachment sync for specialty ambulatory practices.",
    icon: ImagePlus,
    accent: "from-[#2b2157] to-[#5877c7]"
  },
  {
    id: "sol-007",
    name: "TrustLayer Guard",
    vendor: "Cipher Harbor",
    category: "Security",
    integration: "ClaimsOS",
    blurb: "Identity verification, session oversight, and operational audit monitoring for healthcare teams.",
    icon: ShieldCheck,
    accent: "from-[#14532d] to-[#34d399]"
  },
  {
    id: "sol-008",
    name: "Pulse Pay",
    vendor: "Slate Health",
    category: "Payments",
    integration: "Pulse Portal",
    blurb: "Digital patient payment plans, card-on-file controls, and checkout acceleration tools.",
    icon: WalletCards,
    accent: "from-[#7c2d12] to-[#fb923c]"
  },
  {
    id: "sol-009",
    name: "ReadyScan Intake",
    vendor: "FrontDoor AI",
    category: "Patient access",
    integration: "Nimbus Core",
    blurb: "Scanned intake packets transformed into structured registration data and task queues.",
    icon: ScanLine,
    accent: "from-[#5d34f2] to-[#bc9eff]"
  },
  {
    id: "sol-010",
    name: "CareSignal Outreach",
    vendor: "Sunline Health",
    category: "Patient engagement",
    integration: "Pulse Portal",
    blurb: "Outcome-based communication programs for recalls, chronic follow-up, and care gaps.",
    icon: HeartHandshake,
    accent: "from-[#0f766e] to-[#9ff9ea]"
  },
  {
    id: "sol-011",
    name: "PriorAuth Lens",
    vendor: "Bridgeform",
    category: "Revenue cycle",
    integration: "ClaimsOS",
    blurb: "Prior authorization tracking with payer rules, attachment checklists, and timeline alerts.",
    icon: FileSearch,
    accent: "from-[#1f4b8f] to-[#84b8ff]"
  },
  {
    id: "sol-012",
    name: "Practice Beacon",
    vendor: "Meridian Ops",
    category: "Clinical documentation",
    integration: "Insight Hub",
    blurb: "Operational quality monitoring across chart completion, missing vitals, and follow-up readiness.",
    icon: Activity,
    accent: "from-[#312e81] to-[#60a5fa]"
  }
];

const partners: Partner[] = [
  {
    id: "par-001",
    name: "Northbeam Labs",
    focus: "Patient access and scheduling infrastructure",
    integration: "Nimbus Core",
    icon: CalendarClock,
    accent: "from-[#5d34f2] to-[#8e72ff]"
  },
  {
    id: "par-002",
    name: "RevLayer",
    focus: "Revenue cycle optimization and claims readiness",
    integration: "ClaimsOS",
    icon: CreditCard,
    accent: "from-[#0f766e] to-[#2bd4bd]"
  },
  {
    id: "par-003",
    name: "ScribeNest",
    focus: "Ambient AI documentation and visit summarization",
    integration: "Nimbus Core",
    icon: Mic2,
    accent: "from-[#ff9d5c] to-[#ffd08c]"
  },
  {
    id: "par-004",
    name: "Cipher Harbor",
    focus: "Security operations and access assurance",
    integration: "ClaimsOS",
    icon: ShieldCheck,
    accent: "from-[#14532d] to-[#34d399]"
  },
  {
    id: "par-005",
    name: "Radiant Cloud",
    focus: "Imaging and diagnostic routing",
    integration: "Insight Hub",
    icon: ImagePlus,
    accent: "from-[#2b2157] to-[#5877c7]"
  },
  {
    id: "par-006",
    name: "Slate Health",
    focus: "Payment experiences for modern ambulatory practices",
    integration: "Pulse Portal",
    icon: WalletCards,
    accent: "from-[#7c2d12] to-[#fb923c]"
  }
];

export function MarketplaceBrowser() {
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [selectedIntegrations, setSelectedIntegrations] = useState<Integration[]>([]);
  const [tab, setTab] = useState<"partners" | "solutions">("solutions");
  const [visibleCount, setVisibleCount] = useState(9);
  const [sortBy, setSortBy] = useState<SortOption>("name");

  function toggleCategory(category: Category) {
    setSelectedCategories((current) =>
      current.includes(category) ? current.filter((entry) => entry !== category) : [...current, category]
    );
  }

  function toggleIntegration(integration: Integration) {
    setSelectedIntegrations((current) =>
      current.includes(integration) ? current.filter((entry) => entry !== integration) : [...current, integration]
    );
  }

  const featured = solutions.filter((solution) => solution.featured);

  const filteredSolutions = useMemo(() => {
    const filtered = solutions.filter((solution) => {
      const categoryMatch =
        selectedCategories.length === 0 || selectedCategories.includes(solution.category);
      const integrationMatch =
        selectedIntegrations.length === 0 || selectedIntegrations.includes(solution.integration);

      return categoryMatch && integrationMatch;
    });

    return [...filtered].sort((left, right) => {
      if (sortBy === "category") {
        return left.category.localeCompare(right.category) || left.name.localeCompare(right.name);
      }

      return left.name.localeCompare(right.name);
    });
  }, [selectedCategories, selectedIntegrations, sortBy]);

  const filteredPartners = useMemo(() => {
    return partners.filter((partner) => {
      return selectedIntegrations.length === 0 || selectedIntegrations.includes(partner.integration);
    });
  }, [selectedIntegrations]);

  const visibleSolutions = filteredSolutions.slice(0, visibleCount);

  return (
    <div className="space-y-12">
      <div className="overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#251b4f_0%,#123c7c_58%,#0c7b73_100%)] px-6 py-16 text-white shadow-[0_24px_60px_rgba(36,56,91,0.18)]">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.34em] text-[#d8cfff]">Partner ecosystem</p>
          <h1 className="mt-5 text-[2.25rem] font-extrabold leading-tight md:text-[3.65rem]">Nimbus Marketplace</h1>
          <p className="mx-auto mt-5 max-w-3xl text-[0.98rem] leading-8 text-[#ebf4ff] md:text-[1.05rem]">
            Discover vetted solutions that expand Nimbus across intake, revenue, patient communication,
            documentation, imaging, and operational trust layers.
          </p>
          <a
            href="#market-grid"
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/70 px-7 py-3 text-[0.98rem] font-extrabold text-white transition hover:bg-white/10"
          >
            Learn more about our marketplace
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="inline-flex rounded-full border border-[#1fd0b2] bg-white p-1 shadow-sm">
          <button
            className={`rounded-full px-6 py-3 text-sm font-extrabold transition ${
              tab === "partners" ? "bg-[#1f2945] text-white" : "text-[#1f2945]"
            }`}
            onClick={() => setTab("partners")}
            type="button"
          >
            Marketplace partners
          </button>
          <button
            className={`rounded-full px-6 py-3 text-sm font-extrabold transition ${
              tab === "solutions" ? "bg-[#1fd0b2] text-[#103730]" : "text-[#1f2945]"
            }`}
            onClick={() => setTab("solutions")}
            type="button"
          >
            Partner solutions
          </button>
        </div>

        <div className="rounded-full border border-slate-200 bg-white px-4 py-3 text-[0.9rem] font-semibold text-slate-600">
          {tab === "solutions" ? `${filteredSolutions.length} vetted solutions` : `${filteredPartners.length} active partners`}
        </div>
      </div>

      <div id="market-grid" className="grid gap-8 xl:grid-cols-[280px_1fr]">
        <aside className="rounded-[1.5rem] border border-slate-200 bg-[#fbfaf7] p-6">
          <div>
            <h2 className="text-[1.2rem] font-extrabold text-[#1f2945]">Explore by product</h2>
            <div className="mt-5 space-y-4">
              {categories.map((category) => (
                <label key={category} className="flex items-start gap-3 text-[0.94rem] leading-7 text-slate-700">
                  <input
                    checked={selectedCategories.includes(category)}
                    className="mt-1 h-5 w-5 rounded border-slate-300 text-[#5d34f2]"
                    onChange={() => toggleCategory(category)}
                    type="checkbox"
                  />
                  <span>{category}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <h3 className="text-[1.08rem] font-extrabold text-[#1f2945]">Filter by integration</h3>
            <div className="mt-5 space-y-4">
              {integrations.map((integration) => (
                <label key={integration} className="flex items-start gap-3 text-[0.94rem] leading-7 text-slate-700">
                  <input
                    checked={selectedIntegrations.includes(integration)}
                    className="mt-1 h-5 w-5 rounded border-slate-300 text-[#5d34f2]"
                    onChange={() => toggleIntegration(integration)}
                    type="checkbox"
                  />
                  <span>{integration}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mt-10 rounded-[1.25rem] bg-white p-4 shadow-sm">
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-[#5d34f2]">Sort by</p>
            <select
              className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.94rem] font-semibold text-slate-700 outline-none"
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              value={sortBy}
            >
              <option value="name">Name</option>
              <option value="category">Category</option>
            </select>
          </div>

          <button
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-[0.92rem] font-extrabold text-[#1f2945] transition hover:bg-slate-50"
            onClick={() => {
              setSelectedCategories([]);
              setSelectedIntegrations([]);
              setSortBy("name");
            }}
            type="button"
          >
            Reset filters
          </button>
        </aside>

        <div className="space-y-10">
          {tab === "solutions" ? (
            <>
              <section>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="text-[1.3rem] font-extrabold text-[#1f2945]">Featured solutions</h2>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#f2f8ff] px-4 py-2 text-[0.84rem] font-bold text-[#31528f]">
                    <BadgeCheck className="h-4 w-4" />
                    Curated for ambulatory care teams
                  </div>
                </div>

                <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {featured.map((solution) => {
                    const Icon = solution.icon;

                    return (
                      <article
                        key={solution.id}
                        className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_18px_40px_rgba(36,56,91,0.08)]"
                      >
                        <div className={`bg-gradient-to-br ${solution.accent} p-6 text-white`}>
                          <div className="flex h-14 w-14 items-center justify-center rounded-[1.1rem] bg-white/15">
                            <Icon className="h-7 w-7" />
                          </div>
                          <h3 className="mt-5 text-[1.38rem] font-extrabold leading-8">{solution.name}</h3>
                          <p className="mt-2 text-[0.92rem] text-white/90">Solution by {solution.vendor}</p>
                        </div>
                        <div className="p-6">
                          <p className="text-[0.94rem] leading-7 text-slate-600">{solution.blurb}</p>
                          <div className="mt-5 text-[0.88rem] font-bold text-[#1f2945]">
                            Works with: <span className="text-[#5d34f2]">{solution.integration}</span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              <section>
                <h2 className="text-[1.3rem] font-extrabold text-[#1f2945]">All solutions</h2>
                <div className="mt-5 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {visibleSolutions.map((solution) => {
                    const Icon = solution.icon;

                    return (
                      <article
                        key={solution.id}
                        className="flex gap-4 rounded-[1.35rem] border border-slate-200 bg-white p-5 shadow-[0_14px_30px_rgba(36,56,91,0.05)]"
                      >
                        <div
                          className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${solution.accent} text-white shadow-sm`}
                        >
                          <Icon className="h-7 w-7" />
                        </div>
                        <div>
                          <h3 className="text-[1.02rem] font-extrabold leading-7 text-[#101e37]">{solution.name}</h3>
                          <p className="mt-1 text-[0.9rem] text-slate-700">Solution by {solution.vendor}</p>
                          <p className="mt-2 text-[0.9rem] leading-7 text-slate-600">{solution.blurb}</p>
                          <button
                            className="mt-3 inline-flex items-center gap-2 text-[0.9rem] font-extrabold text-[#0f9f8a]"
                            type="button"
                          >
                            View details
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {visibleCount < filteredSolutions.length ? (
                  <div className="mt-10 text-center">
                    <button
                      className="inline-flex items-center gap-3 rounded-full border border-[#1fd0b2] px-8 py-3 text-[0.96rem] font-extrabold text-[#0f9f8a] transition hover:bg-[#ebfffb]"
                      onClick={() => setVisibleCount((count) => count + 6)}
                      type="button"
                    >
                      Load more
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                ) : null}
              </section>
            </>
          ) : (
            <section>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-[1.3rem] font-extrabold text-[#1f2945]">Marketplace partners</h2>
                  <p className="mt-2 text-[0.96rem] leading-7 text-slate-600">
                    Explore the partners extending Nimbus across patient access, documentation, finance, and trust.
                  </p>
                </div>
                <div className="rounded-full bg-[#f7f4ff] px-4 py-2 text-[0.84rem] font-bold text-[#5d34f2]">
                  Reviewed for workflow fit
                </div>
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredPartners.map((partner) => {
                  const Icon = partner.icon;

                  return (
                    <article
                      key={partner.id}
                      className="rounded-[1.45rem] border border-slate-200 bg-white p-6 shadow-[0_18px_36px_rgba(36,56,91,0.06)]"
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[1rem] bg-gradient-to-br ${partner.accent} text-white`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="text-[1.06rem] font-extrabold text-[#101e37]">{partner.name}</h3>
                          <p className="mt-2 text-[0.9rem] leading-7 text-slate-600">{partner.focus}</p>
                        </div>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                        <p className="text-[0.86rem] font-bold text-[#31528f]">{partner.integration}</p>
                        <button className="inline-flex items-center gap-2 text-[0.9rem] font-extrabold text-[#0f9f8a]" type="button">
                          View partner
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          <section className="overflow-hidden rounded-[1.8rem] bg-[linear-gradient(135deg,#251b4f_0%,#123c7c_60%,#0c7b73_100%)] px-6 py-14 text-white shadow-[0_24px_60px_rgba(36,56,91,0.16)]">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.32em] text-[#d8cfff]">Build with Nimbus</p>
              <h2 className="mt-5 text-[2rem] font-extrabold leading-tight md:text-[3rem]">
                Reach growth-focused practices through a partner ecosystem designed for ambulatory care.
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-[0.96rem] leading-8 text-[#eaf4ff]">
                Launch integrations, showcase solution value, and connect with operations leaders looking for measurable workflow lift.
              </p>
              <button
                className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/70 px-7 py-3 text-[0.96rem] font-extrabold text-white transition hover:bg-white/10"
                type="button"
              >
                Become a partner
                <Sparkles className="h-4 w-4" />
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
