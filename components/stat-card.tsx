import { Badge } from "@/components/ui/badge";

export function StatCard({
  label,
  value,
  change
}: {
  label: string;
  value: string;
  change: string;
}) {
  return (
    <article className="surface p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <div className="mt-4 flex items-end justify-between gap-3">
        <p className="text-3xl font-semibold text-slate-950">{value}</p>
        <Badge tone="blue">{change}</Badge>
      </div>
    </article>
  );
}
