"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  phaseSchema,
  type PhaseFormValues,
  type PhaseInput,
} from "@/lib/validations/project";
import { createPhase, deletePhase, updatePhase } from "@/server/actions/project-actions";
import { FormField, inputClassName } from "@/components/ui/form-field";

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
  const { register, handleSubmit, reset, formState: { errors } } = useForm<
    PhaseFormValues,
    unknown,
    PhaseInput
  >({
    resolver: zodResolver(phaseSchema),
    values: existing ? {
      name: existing.name,
      description: existing.description ?? "",
      status: existing.status,
      startDate: toDateInput(existing.startDate),
      endDate: toDateInput(existing.endDate),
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
      <div role="dialog" aria-modal="true" aria-labelledby="phase-dialog-title" className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-xl">
        <h2 id="phase-dialog-title" className="text-lg font-semibold">{editing ? "Edit phase" : "Add project phase"}</h2>
        <form className="mt-5 space-y-4" onSubmit={handleSubmit(save)}>
          <FormField label="Name" error={errors.name?.message}>
            <input {...register("name")} autoFocus className={inputClassName} />
          </FormField>
          <FormField label="Description" error={errors.description?.message}>
            <textarea {...register("description")} rows={2} className={inputClassName} />
          </FormField>
          <FormField label="Status">
            <select {...register("status")} className={inputClassName}>
              <option value="NOT_STARTED">Not started</option><option value="IN_PROGRESS">In progress</option><option value="COMPLETED">Completed</option>
            </select>
          </FormField>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Start date">
              <input type="date" className={inputClassName} {...register("startDate", { setValueAs: (value) => value ? new Date(`${value}T00:00:00`) : undefined })} />
            </FormField>
            <FormField label="End date" error={errors.endDate?.message}>
              <input type="date" className={inputClassName} {...register("endDate", { setValueAs: (value) => value ? new Date(`${value}T00:00:00`) : undefined })} />
            </FormField>
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            {editing && <button type="button" disabled={pending} onClick={remove} className="mr-auto text-sm font-medium text-destructive">Delete phase</button>}
            <button type="button" disabled={pending} onClick={() => setOpen(false)} className="rounded-lg px-4 py-2 text-sm text-muted-foreground hover:bg-muted">Cancel</button>
            <button disabled={pending} className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{pending ? "Saving…" : editing ? "Save changes" : "Create phase"}</button>
          </div>
        </form>
      </div>
    </div>}
  </>;
}

function toDateInput(value: Date | null) {
  return value ? value.toISOString().slice(0, 10) : undefined;
}
