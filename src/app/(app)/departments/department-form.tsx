"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { departmentSchema, type DepartmentInput } from "@/lib/validations/department";
import { createDepartment, updateDepartment, deleteDepartment } from "@/server/actions/department-actions";
import { FormField, inputClassName } from "@/components/ui/form-field";

type Dept = { id: string; name: string; description: string | null };

export function DepartmentForm({ existing }: { existing?: Dept }) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const isEdit = !!existing;

  const { register, handleSubmit, reset, formState: { errors } } = useForm<DepartmentInput>({
    resolver: zodResolver(departmentSchema),
    values: existing ? { name: existing.name, description: existing.description ?? "" } : undefined,
  });

  function run(fn: () => Promise<{ ok: boolean; error?: string }>, successMsg: string) {
    startTransition(async () => {
      const res = await fn();
      if (res.ok) {
        toast.success(successMsg);
        setOpen(false);
        reset();
        router.refresh();
      } else {
        toast.error(res.error ?? "Something went wrong");
      }
    });
  }

  return (
    <>
      {isEdit ? (
        <button onClick={() => setOpen(true)} className="text-sm text-neutral-500 underline hover:text-neutral-900">
          Edit
        </button>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
        >
          New department
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="department-dialog-title"
            className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="department-dialog-title" className="text-lg font-semibold">{isEdit ? "Edit department" : "New department"}</h2>

            <form
              className="mt-4 space-y-4"
              onSubmit={handleSubmit((data) =>
                run(
                  () => (isEdit ? updateDepartment(existing!.id, data) : createDepartment(data)),
                  isEdit ? "Department updated" : "Department created"
                )
              )}
            >
              <FormField label="Name" error={errors.name?.message}>
                <input {...register("name")} className={inputClassName} placeholder="Engineering" autoFocus />
              </FormField>
              <FormField label="Description (optional)">
                <textarea {...register("description")} rows={3} className={inputClassName} />
              </FormField>

              <div className="flex items-center justify-end gap-2 pt-2">
                {isEdit && (
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => {
                      if (!confirm(`Delete "${existing!.name}"? Staff in this department will be unassigned.`)) return;
                      run(() => deleteDepartment(existing!.id), "Department deleted");
                    }}
                    className="mr-auto text-sm font-medium text-destructive hover:underline"
                  >
                    Delete
                  </button>
                )}
                <button type="button" onClick={() => setOpen(false)} className="rounded-lg px-4 py-2 text-sm text-muted-foreground hover:bg-muted">
                  Cancel
                </button>
                <button
                  disabled={pending}
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
                >
                  {pending ? "Saving…" : isEdit ? "Save changes" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
