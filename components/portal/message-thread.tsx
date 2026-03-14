import { Badge } from "@/components/ui/badge";
import type { MessageThread } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function MessageThreadList({ threads }: { threads: MessageThread[] }) {
  return (
    <div className="space-y-3">
      {threads.map((thread) => (
        <article key={thread.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h4 className="font-semibold text-slate-950">{thread.patientName}</h4>
              <p className="mt-1 text-sm text-slate-600">{thread.preview}</p>
            </div>
            <div className="text-right">
              {thread.unread ? <Badge tone="amber">Needs response</Badge> : <Badge tone="green">Closed loop</Badge>}
              <p className="mt-2 text-xs text-slate-500">{formatDate(thread.updatedAt)}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
