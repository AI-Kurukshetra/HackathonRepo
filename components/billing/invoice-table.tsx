import { Badge } from "@/components/ui/badge";
import type { Invoice } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

export function InvoiceTable({ invoices }: { invoices: Invoice[] }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-100 text-slate-600">
          <tr>
            <th className="px-5 py-4 font-medium">Invoice</th>
            <th className="px-5 py-4 font-medium">Patient</th>
            <th className="px-5 py-4 font-medium">Issued</th>
            <th className="px-5 py-4 font-medium">Payment</th>
            <th className="px-5 py-4 font-medium">Claim</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {invoices.map((invoice) => (
            <tr key={invoice.id}>
              <td className="px-5 py-4 font-semibold text-slate-950">
                {invoice.id}
                <p className="mt-1 font-normal text-slate-500">{formatCurrency(invoice.amount)}</p>
              </td>
              <td className="px-5 py-4 text-slate-600">{invoice.patientName}</td>
              <td className="px-5 py-4 text-slate-600">{formatDate(invoice.issuedAt)}</td>
              <td className="px-5 py-4">
                <Badge tone={invoice.status === "paid" ? "green" : invoice.status === "overdue" ? "red" : "amber"}>
                  {invoice.status}
                </Badge>
              </td>
              <td className="px-5 py-4">
                <Badge tone={invoice.claimStatus === "paid" ? "green" : invoice.claimStatus === "denied" ? "red" : "blue"}>
                  {invoice.claimStatus.replace("_", " ")}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
