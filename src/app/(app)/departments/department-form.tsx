"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { departmentSchema, type DepartmentInput } from "@/lib/validations/department";
import { createDepartment, updateDepartment, deleteDepartment } from "@/server/actions/department-actions";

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
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-semibold">{isEdit ? "Edit department" : "New department"}</h2>

            <form
              className="mt-4 space-y-4"
              onSubmit={handleSubmit((data) =>
                run(
                  () => (isEdit ? updateDepartment(existing!.id, data) : createDepartment(data)),
                  isEdit ? "Department updated" : "Department created"
                )
              )}
            >
              <label className="block">
                <span className="mb-1 block text-sm font-medium">Name</span>
                <input {...register("name")} className={inputCls} placeholder="Engineering" autoFocus />
                {errors.name && <span className="mt-1 block text-xs text-red-600">{errors.name.message}</span>}
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium">Description (optional)</span>
                <textarea {...register("description")} rows={3} className={inputCls} />
              </label>

              <div className="flex items-center justify-end gap-2 pt-2">
                {isEdit && (
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => {
                      if (!confirm(`Delete "${existing!.name}"? Staff in this department will be unassigned.`)) return;
                      run(() => deleteDepartment(existing!.id), "Department deleted");
                    }}
                    className="mr-auto text-sm font-medium text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                )}
                <button type="button" onClick={() => setOpen(false)} className="rounded-lg px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-100">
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

const inputCls =
  "w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10";
