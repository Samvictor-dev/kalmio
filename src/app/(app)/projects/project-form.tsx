"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  projectSchema,
  type ProjectFormValues,
  type ProjectInput,
} from "@/lib/validations/project";
import { createProject, deleteProject, updateProject } from "@/server/actions/project-actions";
import { FormField, inputClassName } from "@/components/ui/form-field";

type ExistingProject = {
  id: string;
  name: string;
  description: string | null;
  status: ProjectInput["status"];
  startDate: Date | null;
  endDate: Date | null;
};

export function ProjectForm({ existing }: { existing?: ExistingProject }) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const editing = !!existing;
  const { register, handleSubmit, reset, formState: { errors } } = useForm<
    ProjectFormValues,
    unknown,
    ProjectInput
  >({
    resolver: zodResolver(projectSchema),
    values: existing ? {
      name: existing.name,
      description: existing.description ?? "",
      status: existing.status,
      startDate: toDateInput(existing.startDate),
      endDate: toDateInput(existing.endDate),
    } : undefined,
    defaultValues: { status: "PLANNED" },
  });

  function save(data: ProjectInput) {
    startTransition(async () => {
      const result = editing
        ? await updateProject(existing!.id, data)
        : await createProject(data);
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      toast.success(editing ? "Project updated" : "Project created");
      setOpen(false);
      reset();
      router.refresh();
    });
  }

  function remove() {
    if (!existing || !confirm(`Delete “${existing.name}” and its phases?`)) return;
    startTransition(async () => {
      const result = await deleteProject(existing.id);
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      toast.success("Project deleted");
      setOpen(false);
      router.push("/projects");
      router.refresh();
    });
  }

  return <>
    <button type="button" onClick={() => setOpen(true)} className={editing
      ? "text-sm text-neutral-500 underline hover:text-neutral-900"
      : "rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"}>
      {editing ? "Edit project" : "New project"}
    </button>
    {open && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget && !pending) setOpen(false); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-xl">
        <h2 id="project-dialog-title" className="text-lg font-semibold">{editing ? "Edit project" : "New project"}</h2>
        <form className="mt-5 space-y-4" onSubmit={handleSubmit(save)}>
          <FormField label="Name" error={errors.name?.message}>
            <input {...register("name")} autoFocus className={inputClassName} />
          </FormField>
          <FormField label="Description" error={errors.description?.message}>
            <textarea {...register("description")} rows={3} className={inputClassName} />
          </FormField>
          <FormField label="Status">
            <select {...register("status")} className={inputClassName}>
              <option value="PLANNED">Planned</option><option value="IN_PROGRESS">In progress</option>
              <option value="ON_HOLD">On hold</option><option value="COMPLETED">Completed</option>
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
            {editing && <button type="button" disabled={pending} onClick={remove} className="mr-auto text-sm font-medium text-destructive">Delete project</button>}
            <button type="button" disabled={pending} onClick={() => setOpen(false)} className="rounded-lg px-4 py-2 text-sm text-muted-foreground hover:bg-muted">Cancel</button>
            <button disabled={pending} className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{pending ? "Saving…" : editing ? "Save changes" : "Create project"}</button>
          </div>
        </form>
      </div>
    </div>}
  </>;
}

function toDateInput(value: Date | null) {
  return value ? value.toISOString().slice(0, 10) : undefined;
}
