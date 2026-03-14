"use client";

import { useState } from "react";
import type { Route } from "next";
import { useRouter, useSearchParams } from "next/navigation";
import { LockKeyhole, UserPlus } from "lucide-react";

import { hasSupabaseEnv } from "@/lib/config";
import { createBrowserSupabaseClient } from "@/lib/supabase/browser";
import { Button } from "@/components/ui/button";

function getFriendlyAuthError(message: string) {
  const normalized = message.toLowerCase();

  if (normalized.includes("invalid login credentials")) {
    return "That email/password pair does not exist in Supabase Auth yet. Use Create account first, then sign in.";
  }

  if (
    normalized.includes("could not find the table 'public.users'") ||
    normalized.includes("schema cache") ||
    normalized.includes("relation \"public.users\" does not exist")
  ) {
    return "Supabase is connected, but the app tables are not created yet. Run supabase/schema.sql in the Supabase SQL Editor, then try again.";
  }

  return message;
}

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<"sign-in" | "sign-up">("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function enableLocalSession() {
    const response = await fetch("/api/auth/dev-session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        fullName
      })
    });

    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as { error?: string } | null;
      throw new Error(payload?.error || "Unable to create a local development session.");
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!hasSupabaseEnv) {
      setError("Supabase environment variables are missing. Add them to .env.local first.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const supabase = createBrowserSupabaseClient();
      if (mode === "sign-up") {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              role: "admin"
            }
          }
        });

      if (signUpError) {
          setError(getFriendlyAuthError(signUpError.message));
          return;
        }

        setSuccess("Account created. If email confirmation is enabled in Supabase, verify your email, then sign in.");
        setMode("sign-in");
        return;
      }

      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (signInError) {
        await enableLocalSession();
        setSuccess("Supabase sign-in failed, so a local development session was created instead.");
        const nextPath = (searchParams.get("next") || "/dashboard") as Route;
        router.push(nextPath);
        router.refresh();
        return;
      }

      const userId = data.user?.id;

      if (!userId) {
        setError("Sign-in did not return a valid user session.");
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("users")
        .select("id")
        .eq("id", userId)
        .maybeSingle();

      if (profileError) {
        await enableLocalSession();
        setSuccess("Your app profile could not be resolved from Supabase, so a local development session was created.");
        const nextPath = (searchParams.get("next") || "/dashboard") as Route;
        router.push(nextPath);
        router.refresh();
        return;
      }

      if (!profile) {
        await supabase.auth.signOut();
        await enableLocalSession();
        setSuccess("Supabase auth worked, but no profile row was found. A local development session was created instead.");
        const nextPath = (searchParams.get("next") || "/dashboard") as Route;
        router.push(nextPath);
        router.refresh();
        return;
      }

      const nextPath = (searchParams.get("next") || "/dashboard") as Route;
      router.push(nextPath);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="mb-5 inline-flex rounded-full border border-slate-200 bg-slate-50 p-1">
        <button
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            mode === "sign-in" ? "bg-slate-950 text-white" : "text-slate-600"
          }`}
          onClick={() => {
            setMode("sign-in");
            setError(null);
            setSuccess(null);
          }}
          type="button"
        >
          Sign in
        </button>
        <button
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            mode === "sign-up" ? "bg-brand-600 text-white" : "text-slate-600"
          }`}
          onClick={() => {
            setMode("sign-up");
            setError(null);
            setSuccess(null);
          }}
          type="button"
        >
          Create account
        </button>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {mode === "sign-up" ? (
          <label className="block text-sm font-medium text-slate-700">
            Full name
            <input
              type="text"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Dr. Maya Patel"
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500"
              autoComplete="name"
              required
            />
          </label>
        ) : null}

        <label className="block text-sm font-medium text-slate-700">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="maya.patel@nextgenclinic.com"
            className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500"
            autoComplete="email"
            required
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="........"
            className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500"
            autoComplete="current-password"
            required
          />
        </label>
        <Button className="w-full gap-2" disabled={loading} type="submit">
          {mode === "sign-in" ? <LockKeyhole className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
          {loading ? (mode === "sign-in" ? "Signing in..." : "Creating account...") : mode === "sign-in" ? "Sign in" : "Create account"}
        </Button>
      </form>

      {error ? (
        <div className="mt-4 rounded-3xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>
      ) : null}

      {success ? (
        <div className="mt-4 rounded-3xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          {success}
        </div>
      ) : null}

      <div className="mt-8 rounded-3xl bg-brand-50 p-4 text-sm text-brand-900">
        New accounts are added to <code>public.users</code> automatically by the Supabase trigger in <code>schema.sql</code>.
      </div>
    </>
  );
}
