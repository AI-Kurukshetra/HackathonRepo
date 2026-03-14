import { Button } from "@/components/ui/button";

export function PatientForm() {
  return (
    <form className="grid gap-4 md:grid-cols-2">
      {[
        { label: "Full name", placeholder: "Angela Ruiz" },
        { label: "Date of birth", placeholder: "1988-04-22", type: "date" },
        { label: "Gender", placeholder: "Female" },
        { label: "Phone", placeholder: "(555) 410-2234" },
        { label: "Email", placeholder: "angela.ruiz@example.com", type: "email" },
        { label: "Insurance", placeholder: "Blue Horizon PPO" }
      ].map((field) => (
        <label key={field.label} className="block text-sm font-medium text-slate-700">
          {field.label}
          <input
            type={field.type ?? "text"}
            placeholder={field.placeholder}
            className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500"
          />
        </label>
      ))}
      <label className="block text-sm font-medium text-slate-700 md:col-span-2">
        Allergies
        <textarea
          placeholder="Penicillin, Peanuts"
          className="mt-2 min-h-24 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500"
        />
      </label>
      <div className="md:col-span-2">
        <Button type="button">Save patient</Button>
      </div>
    </form>
  );
}
