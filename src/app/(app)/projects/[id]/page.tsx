import Link from "next/link";
import { notFound } from "next/navigation";
import { getSessionOrRedirect } from "@/server/session";
import { getProject } from "@/server/services/projects";
import { listStaffForAssignment } from "@/server/services/staff";
import { ProjectForm } from "../project-form";
import { AssignStaff } from "./assign-staff";
import { PhaseForm } from "./phase-form";

export const instant = false;

const projectStatus = {
  PLANNED: "Planned",
  IN_PROGRESS: "In progress",
  ON_HOLD: "On hold",
  COMPLETED: "Completed",
} as const;
const phaseStatus = {
  NOT_STARTED: "Not started",
  IN_PROGRESS: "In progress",
  COMPLETED: "Completed",
} as const;

export default async function ProjectDetailPage({ params }: PageProps<"/projects/[id]">) {
  const { id } = await params;
  const { orgId, user } = await getSessionOrRedirect();
  let project: Awaited<ReturnType<typeof getProject>>;
  try {
    project = await getProject(orgId, id);
  } catch (error) {
    if (error instanceof Error && error.message === "Project not found") notFound();
    throw error;
  }
  const staff = await listStaffForAssignment(orgId);
  const canManage = user.role === "OWNER";
  const assignedIds = project.staff.map(({ staff: member }) => member.id);

  return (
    <div className="space-y-6">
      <Link href="/projects" className="text-sm text-neutral-500 hover:text-neutral-900">← All projects</Link>
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight">{project.name}</h1>
            <StatusBadge label={projectStatus[project.status]} status={project.status} />
          </div>
          <p className="mt-2 text-sm text-neutral-500">{formatDate(project.startDate)} – {formatDate(project.endDate)}</p>
          {project.description && <p className="mt-4 max-w-3xl whitespace-pre-wrap text-sm leading-6 text-neutral-600">{project.description}</p>}
        </div>
        {canManage && <ProjectForm existing={project} />}
      </header>

      <section className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4">
          <div><h2 className="font-semibold">Phases</h2><p className="mt-1 text-xs text-neutral-500">{project.phases.filter((phase) => phase.status === "COMPLETED").length} of {project.phases.length} completed</p></div>
          {canManage && <PhaseForm projectId={project.id} />}
        </div>
        {project.phases.length === 0 ? (
          <p className="p-6 text-sm text-neutral-500">No phases yet. Add phases to break this project into steps.</p>
        ) : (
          <ol className="divide-y divide-neutral-100">
            {project.phases.map((phase, index) => (
              <li key={phase.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-xs font-medium">{index + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{phase.name}</p>
                  {phase.description && <p className="mt-1 text-xs text-neutral-500">{phase.description}</p>}
                  {(phase.startDate || phase.endDate) && <p className="mt-1 text-xs text-neutral-400">{formatDate(phase.startDate)} – {formatDate(phase.endDate)}</p>}
                </div>
                <StatusBadge label={phaseStatus[phase.status]} status={phase.status} />
                {canManage && <PhaseForm projectId={project.id} existing={phase} />}
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4">
          <div><h2 className="font-semibold">Assigned staff</h2><p className="mt-1 text-xs text-neutral-500">{project.staff.length} assigned</p></div>
          {canManage && staff.length > 0 && <AssignStaff projectId={project.id} staff={staff.map(({ id, name }) => ({ id, name }))} assignedIds={assignedIds} />}
        </div>
        {project.staff.length === 0 ? (
          <p className="p-6 text-sm text-neutral-500">No staff assigned to this project.</p>
        ) : (
          <ul className="divide-y divide-neutral-100">
            {project.staff.map(({ staff: member }) => (
              <li key={member.id} className="flex items-center justify-between px-5 py-3">
                <span className="text-sm font-medium">{member.name}</span><span className="text-xs text-neutral-500">{member.role}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function StatusBadge({ label, status }: { label: string; status: string }) {
  const color = status === "COMPLETED" ? "bg-emerald-50 text-emerald-700" : status === "IN_PROGRESS" ? "bg-blue-50 text-blue-700" : status === "ON_HOLD" ? "bg-amber-50 text-amber-700" : "bg-neutral-100 text-neutral-600";
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${color}`}>{label}</span>;
}

function formatDate(value: Date | null) {
  return value ? new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(value) : "No date";
}
