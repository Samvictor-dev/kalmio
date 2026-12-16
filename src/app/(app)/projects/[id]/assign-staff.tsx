"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { assignStaff } from "@/server/actions/project-actions";

export function AssignStaff({ projectId, staff, assignedIds }: { projectId: string; staff: { id: string; name: string }[]; assignedIds: string[] }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>(assignedIds);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <>
      <button type="button" onClick={() => { setSelected(assignedIds); setOpen(true); }}
        className="rounded-lg border border-neutral-300 px-3 py-1.5 text-xs font-medium transition hover:bg-neutral-100">
        Assign staff
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setOpen(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="assign-staff-dialog-title" className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h2 id="assign-staff-dialog-title" className="text-lg font-semibold">Assign staff</h2>
            <div className="mt-4 max-h-56 space-y-2 overflow-y-auto">
              {staff.map((s) => (
                <label key={s.id} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={selected.includes(s.id)}
                    onChange={(e) =>
                      setSelected((prev) => (e.target.checked ? [...prev, s.id] : prev.filter((id) => id !== s.id)))
                    }
                  />
                  {s.name}
                </label>
              ))}
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setOpen(false)} className="rounded-lg px-4 py-2 text-sm text-muted-foreground hover:bg-muted">
                Cancel
              </button>
              <button
                disabled={pending}
                onClick={() =>
                  startTransition(async () => {
                    const res = await assignStaff(projectId, selected);
                    if (res.ok) { toast.success("Project assignments saved"); setOpen(false); router.refresh(); }
                    else toast.error(res.error ?? "Failed");
                  })
                }
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50">
                {pending ? "Assigning…" : "Assign"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
