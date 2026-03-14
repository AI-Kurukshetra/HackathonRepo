import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="surface max-w-xl p-10 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-700">Chart not found</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-950">We couldn’t find that page.</h1>
        <p className="mt-3 text-slate-600">
          The requested route may be missing, restricted by role, or no longer available in this workspace.
        </p>
        <Link href="/dashboard" className="mt-6 inline-block">
          <Button>Return to dashboard</Button>
        </Link>
      </div>
    </main>
  );
}
