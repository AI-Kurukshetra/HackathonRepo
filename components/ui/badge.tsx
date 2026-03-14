import type { PropsWithChildren } from "react";

import { cn } from "@/lib/utils";

export function Badge({
  children,
  tone = "slate",
  className
}: PropsWithChildren<{ tone?: "slate" | "green" | "amber" | "red" | "blue"; className?: string }>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        tone === "slate" && "bg-slate-100 text-slate-700",
        tone === "green" && "bg-emerald-100 text-emerald-700",
        tone === "amber" && "bg-amber-100 text-amber-700",
        tone === "red" && "bg-rose-100 text-rose-700",
        tone === "blue" && "bg-brand-100 text-brand-700",
        className
      )}
    >
      {children}
    </span>
  );
}
