"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { projectSchema, type ProjectInput } from "@/lib/validations/project";
import { createProject, deleteProject, updateProject } from "@/server/actions/project-actions";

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
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ProjectInput>({
    resolver: zodResolver(projectSchema),
    values: existing ? {
      name: existing.name,
      description: existing.description ?? "",
      status: existing.status,
      startDate: toDateInput(existing.startDate) as unknown as Date,
      endDate: toDateInput(existing.endDate) as unknown as Date,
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
      <div role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <h2 id="project-dialog-title" className="text-lg font-semibold">{editing ? "Edit project" : "New project"}</h2>
        <form className="mt-5 space-y-4" onSubmit={handleSubmit(save)}>
          <label className="block"><span className="mb-1 block text-sm font-medium">Name</span>
            <input {...register("name")} autoFocus className={inputClass} />
            {errors.name && <FieldError>{errors.name.message}</FieldError>}
          </label>
          <label className="block"><span className="mb-1 block text-sm font-medium">Description</span>
            <textarea {...register("description")} rows={3} className={inputClass} />
            {errors.description && <FieldError>{errors.description.message}</FieldError>}
          </label>
          <label className="block"><span className="mb-1 block text-sm font-medium">Status</span>
            <select {...register("status")} className={inputClass}>
              <option value="PLANNED">Planned</option><option value="IN_PROGRESS">In progress</option>
              <option value="ON_HOLD">On hold</option><option value="COMPLETED">Completed</option>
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
            {editing && <button type="button" disabled={pending} onClick={remove} className="mr-auto text-sm font-medium text-red-600">Delete project</button>}
            <button type="button" disabled={pending} onClick={() => setOpen(false)} className="rounded-lg px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-100">Cancel</button>
            <button disabled={pending} className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{pending ? "Saving…" : editing ? "Save changes" : "Create project"}</button>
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
