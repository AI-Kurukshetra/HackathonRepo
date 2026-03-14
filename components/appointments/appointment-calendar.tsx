"use client";

import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import type { Appointment } from "@/lib/types";
import { cn, formatTime } from "@/lib/utils";

const statuses: Appointment["status"][] = ["booked", "checked_in", "completed", "cancelled"];

export function AppointmentCalendar({ appointments }: { appointments: Appointment[] }) {
  const [selectedStatus, setSelectedStatus] = useState<Appointment["status"] | "all">("all");

  const filteredAppointments = useMemo(() => {
    if (selectedStatus === "all") {
      return appointments;
    }

    return appointments.filter((appointment) => appointment.status === selectedStatus);
  }, [appointments, selectedStatus]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          className={cn(
            "rounded-full px-4 py-2 text-sm font-medium",
            selectedStatus === "all" ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-700"
          )}
          onClick={() => setSelectedStatus("all")}
          type="button"
        >
          All slots
        </button>
        {statuses.map((status) => (
          <button
            key={status}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium capitalize",
              selectedStatus === status ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-700"
            )}
            onClick={() => setSelectedStatus(status)}
            type="button"
          >
            {status.replace("_", " ")}
          </button>
        ))}
      </div>

      <div className="grid gap-3">
        {filteredAppointments.map((appointment) => (
          <article
            key={appointment.id}
            className="rounded-3xl border border-slate-200 bg-slate-50 p-4 md:grid md:grid-cols-[140px_1fr_140px] md:items-center"
          >
            <div>
              <p className="text-lg font-semibold text-slate-950">{formatTime(appointment.startsAt)}</p>
              <p className="text-sm text-slate-500">{appointment.location}</p>
            </div>
            <div className="mt-3 md:mt-0">
              <p className="font-semibold text-slate-950">{appointment.patientName}</p>
              <p className="text-sm text-slate-600">
                {appointment.visitType} with {appointment.providerName}
              </p>
            </div>
            <div className="mt-3 md:mt-0 md:text-right">
              <Badge
                tone={
                  appointment.status === "completed"
                    ? "green"
                    : appointment.status === "cancelled"
                      ? "red"
                      : appointment.status === "checked_in"
                        ? "amber"
                        : "blue"
                }
              >
                {appointment.status.replace("_", " ")}
              </Badge>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
