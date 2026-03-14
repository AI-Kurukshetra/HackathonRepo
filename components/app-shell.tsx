import type { ReactNode } from "react";
import type { Route } from "next";
import Link from "next/link";
import { Activity, CalendarRange, ClipboardList, CreditCard, MessageSquareHeart, Settings2, UsersRound } from "lucide-react";

import { LogoutButton } from "@/components/auth/logout-button";
import { getCurrentUser } from "@/lib/auth";
import { cn, initials } from "@/lib/utils";

const navigation: Array<{
  href: Route;
  label: string;
  icon: typeof Activity;
}> = [
  { href: "/dashboard", label: "Dashboard", icon: Activity },
  { href: "/patients", label: "Patients", icon: UsersRound },
  { href: "/appointments", label: "Appointments", icon: CalendarRange },
  { href: "/medical-records", label: "Medical Records", icon: ClipboardList },
  { href: "/billing", label: "Billing", icon: CreditCard },
  { href: "/patient-portal", label: "Patient Portal", icon: MessageSquareHeart },
  { href: "/settings", label: "Settings", icon: Settings2 }
];

export async function AppShell({
  children,
  activePath
}: {
  children: ReactNode;
  activePath: string;
}) {
  const user = await getCurrentUser();

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="surface bg-slate-950 text-white">
          <div className="flex h-full flex-col gap-8 p-6">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-400/20 text-brand-100">
                  NG
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">EHR Suite</p>
                  <h1 className="text-lg font-semibold">NextGen Ambulatory</h1>
                </div>
              </div>
              <p className="text-sm text-slate-300">
                Coordinated care, operations visibility, and AI-assisted documentation in one workflow.
              </p>
            </div>

            <nav className="space-y-2">
              {navigation.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition",
                    activePath === href
                      ? "bg-white text-slate-950"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              ))}
            </nav>

            <div className="mt-auto rounded-3xl bg-white/10 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Signed in</p>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-400 text-sm font-semibold text-slate-950">
                  {initials(user.fullName)}
                </div>
                <div>
                  <p className="font-medium">{user.fullName}</p>
                  <p className="text-sm text-slate-300">{user.role}</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <main className="space-y-4">
          <header className="surface flex items-center justify-between px-6 py-5">
            <div>
              <p className="text-sm text-slate-500">Practice command center</p>
              <h2 className="text-2xl font-semibold text-slate-950">NextGen Ambulatory Care Platform</h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-800">
                HIPAA-friendly architecture with RBAC and audit logging
              </div>
              <LogoutButton />
            </div>
          </header>
          {children}
        </main>
      </div>
    </div>
  );
}
