"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { staffSchema, type StaffInput } from "@/lib/validations/staff";
import { createStaff, updateStaff, deleteStaff } from "@/server/actions/staff-actions";
import { FormField, inputClassName } from "@/components/ui/form-field";

type Existing = StaffInput & { id: string };
type Dept = { id: string; name: string };

export function StaffForm({ departments, existing }: { departments: Dept[]; existing?: Existing }) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const isEdit = !!existing;

  const { register, handleSubmit, reset, formState: { errors } } = useForm<StaffInput>({
    resolver: zodResolver(staffSchema),
    values: existing ? { name: existing.name, email: existing.email, role: existing.role, phone: existing.phone, departmentId: existing.departmentId } : undefined,
  });

  function run(fn: () => Promise<{ ok: boolean; error?: string }>, msg: string) {
    startTransition(async () => {
      const res = await fn();
      if (res.ok) { toast.success(msg); setOpen(false); reset(); router.refresh(); }
      else toast.error(res.error ?? "Something went wrong");
    });
  }

  return (
    <>
      {isEdit ? (
        <button onClick={() => setOpen(true)} className="text-sm text-neutral-500 underline hover:text-neutral-900">Edit</button>
      ) : (
        <button onClick={() => setOpen(true)}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90">
          Add staff
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setOpen(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="staff-dialog-title" className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h2 id="staff-dialog-title" className="text-lg font-semibold">{isEdit ? "Edit staff" : "Add staff"}</h2>

            <form className="mt-4 space-y-4"
              onSubmit={handleSubmit((data) =>
                run(() => (isEdit ? updateStaff(existing!.id, data) : createStaff(data)),
                  isEdit ? "Staff updated" : "Staff added"))}>

              <FormField label="Full name" error={errors.name?.message}>
                <input {...register("name")} className={inputClassName} autoFocus />
              </FormField>
              <FormField label="Email" error={errors.email?.message}>
                <input {...register("email")} type="email" className={inputClassName} />
              </FormField>
              <FormField label="Job title" error={errors.role?.message}>
                <input {...register("role")} className={inputClassName} placeholder="Backend Developer" />
              </FormField>
              <FormField label="Phone (optional)">
                <input {...register("phone")} className={inputClassName} />
              </FormField>
              <FormField label="Department">
                <select {...register("departmentId")} className={inputClassName} defaultValue="">
                  <option value="">— None —</option>
                  {departments.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </FormField>

              <div className="flex items-center justify-end gap-2 pt-2">
                {isEdit && (
                  <button type="button" disabled={pending}
                    onClick={() => {
                      if (!confirm(`Delete "${existing!.name}"?`)) return;
                      run(() => deleteStaff(existing!.id), "Staff deleted");
                    }}
                    className="mr-auto text-sm font-medium text-destructive hover:underline">
                    Delete
                  </button>
                )}
                <button type="button" onClick={() => setOpen(false)}
                  className="rounded-lg px-4 py-2 text-sm text-muted-foreground hover:bg-muted">
                  Cancel
                </button>
                <button disabled={pending}
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60">
                  {pending ? "Saving…" : isEdit ? "Save changes" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
