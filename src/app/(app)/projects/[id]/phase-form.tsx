"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { phaseSchema, type PhaseInput } from "@/lib/validations/project";
import { createPhase, deletePhase, updatePhase } from "@/server/actions/project-actions";

type ExistingPhase = {
  id: string;
  name: string;
  description: string | null;
  status: PhaseInput["status"];
  startDate: Date | null;
  endDate: Date | null;
};

export function PhaseForm({ projectId, existing }: { projectId: string; existing?: ExistingPhase }) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const editing = !!existing;
  const { register, handleSubmit, reset, formState: { errors } } = useForm<PhaseInput>({
    resolver: zodResolver(phaseSchema),
    values: existing ? {
      name: existing.name,
      description: existing.description ?? "",
      status: existing.status,
      startDate: toDateInput(existing.startDate) as unknown as Date,
      endDate: toDateInput(existing.endDate) as unknown as Date,
    } : undefined,
    defaultValues: { status: "NOT_STARTED" },
  });

  function save(data: PhaseInput) {
    startTransition(async () => {
      const result = editing
        ? await updatePhase(existing!.id, projectId, data)
        : await createPhase(projectId, data);
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      toast.success(editing ? "Phase updated" : "Phase created");
      setOpen(false);
      reset();
      router.refresh();
    });
  }

  function remove() {
    if (!existing || !confirm(`Delete phase “${existing.name}”?`)) return;
    startTransition(async () => {
      const result = await deletePhase(existing.id, projectId);
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      toast.success("Phase deleted");
      setOpen(false);
      router.refresh();
    });
  }

  return <>
    <button type="button" onClick={() => setOpen(true)} className={editing ? "text-xs text-neutral-500 underline" : "rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground hover:bg-primary/90"}>
      {editing ? "Edit" : "Add phase"}
    </button>
    {open && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget && !pending) setOpen(false); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="phase-dialog-title" className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        <h2 id="phase-dialog-title" className="text-lg font-semibold">{editing ? "Edit phase" : "Add project phase"}</h2>
        <form className="mt-5 space-y-4" onSubmit={handleSubmit(save)}>
          <label className="block"><span className="mb-1 block text-sm font-medium">Name</span>
            <input {...register("name")} autoFocus className={inputClass} />
            {errors.name && <FieldError>{errors.name.message}</FieldError>}
          </label>
          <label className="block"><span className="mb-1 block text-sm font-medium">Description</span>
            <textarea {...register("description")} rows={2} className={inputClass} />
            {errors.description && <FieldError>{errors.description.message}</FieldError>}
          </label>
          <label className="block"><span className="mb-1 block text-sm font-medium">Status</span>
            <select {...register("status")} className={inputClass}>
              <option value="NOT_STARTED">Not started</option><option value="IN_PROGRESS">In progress</option><option value="COMPLETED">Completed</option>
            </select>
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block"><span className="mb-1 block text-sm font-medium">Start date</span>
              <input type="date" className={inputClass} {...register("startDate", { setValueAs: (value) => value ? new Date(`${value}T00:00:00`) : undefined })} />
            </label>
            <label className="block"><span className="mb-1 block text-sm font-medium">End date</span>
              <input type="date" className={inputClass} {...register("endDate", { setValueAs: (value) => value ? new Date(`${value}T00:00:00`) : undefined })} />
              {errors.endDate && <FieldError>{errors.endDate.message}</FieldError>}
            </label>
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            {editing && <button type="button" disabled={pending} onClick={remove} className="mr-auto text-sm font-medium text-red-600">Delete phase</button>}
            <button type="button" disabled={pending} onClick={() => setOpen(false)} className="rounded-lg px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-100">Cancel</button>
            <button disabled={pending} className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{pending ? "Saving…" : editing ? "Save changes" : "Create phase"}</button>
          </div>
        </form>
      </div>
    </div>}
  </>;
}

function FieldError({ children }: { children?: React.ReactNode }) {
  return <span className="mt-1 block text-xs text-red-600">{children}</span>;
}

function toDateInput(value: Date | null) {
  return value ? value.toISOString().slice(0, 10) : undefined;
}

const inputClass = "w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10";
