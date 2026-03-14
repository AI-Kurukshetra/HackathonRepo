"use client";

import Link from "next/link";
import { Suspense } from "react";
import { Stethoscope } from "lucide-react";

import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/80 bg-white shadow-card lg:grid-cols-[0.95fr_1.05fr]">
        <section className="bg-slate-950 p-8 text-white md:p-10">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-400/20">
              <Stethoscope className="h-5 w-5 text-brand-200" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Secure Workspace</p>
              <h1 className="text-xl font-semibold">Clinic Staff Login</h1>
            </div>
          </div>
          <div className="mt-12 space-y-6">
            <h2 className="text-4xl font-semibold">Care delivery with less friction.</h2>
            <p className="max-w-md text-slate-300">
              Sign in with Supabase Auth to access protected dashboards, patient workflows, and AI note assistance.
            </p>
          </div>
        </section>

        <section className="p-8 md:p-10">
          <div className="mx-auto max-w-md">
            <div className="mb-8">
              <p className="text-sm text-brand-700">Supabase authentication</p>
              <h2 className="mt-2 text-3xl font-semibold text-slate-950">Welcome back</h2>
            </div>

            <Suspense fallback={<div className="text-center text-sm text-slate-500">Loading...</div>}>
              <LoginForm />
            </Suspense>

            <Link href="/dashboard" className="mt-6 inline-block text-sm font-medium text-brand-700 hover:text-brand-800">
              Continue to demo workspace
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
