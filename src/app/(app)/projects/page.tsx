import Link from "next/link";
import { getSessionOrRedirect } from "@/server/session";
import { listProjects } from "@/server/services/projects";
import { ProjectForm } from "./project-form";

export const instant = false;

const statusLabel = {
  PLANNED: "Planned",
  IN_PROGRESS: "In progress",
  ON_HOLD: "On hold",
  COMPLETED: "Completed",
} as const;

export default async function ProjectsPage() {
  const { orgId, user } = await getSessionOrRedirect();
  const projects = await listProjects(orgId);
  const canManage = user.role === "OWNER";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
          <p className="text-sm text-neutral-500">Plan work, track phases, and coordinate your team.</p>
        </div>
        {canManage && <ProjectForm />}
      </div>

      {projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-12 text-center">
          <h2 className="font-medium">No projects yet</h2>
          <p className="mt-1 text-sm text-neutral-500">Create a project to organize work into phases.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-neutral-200 text-left text-xs uppercase tracking-wide text-neutral-500">
              <th className="px-5 py-3 font-medium">Project</th><th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Phases</th><th className="px-5 py-3 font-medium">Staff</th>
              <th className="px-5 py-3 font-medium">Timeline</th>
            </tr></thead>
            <tbody className="divide-y divide-neutral-100">
              {projects.map((project) => (
                <tr key={project.id} className="hover:bg-neutral-50">
                  <td className="px-5 py-4">
                    <Link href={`/projects/${project.id}`} className="font-medium text-neutral-900 hover:underline">{project.name}</Link>
                    {project.description && <p className="mt-1 max-w-lg truncate text-xs text-neutral-500">{project.description}</p>}
                  </td>
                  <td className="px-5 py-4"><StatusBadge status={project.status} /></td>
                  <td className="px-5 py-4 text-neutral-600">{project.phases.filter((phase) => phase.status === "COMPLETED").length}/{project.phases.length}</td>
                  <td className="px-5 py-4 text-neutral-600">{project._count.staff}</td>
                  <td className="px-5 py-4 text-xs text-neutral-500">{formatDate(project.startDate)} – {formatDate(project.endDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: keyof typeof statusLabel }) {
  const color = status === "COMPLETED" ? "bg-emerald-50 text-emerald-700" : status === "IN_PROGRESS" ? "bg-blue-50 text-blue-700" : status === "ON_HOLD" ? "bg-amber-50 text-amber-700" : "bg-neutral-100 text-neutral-600";
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${color}`}>{statusLabel[status]}</span>;
}

function formatDate(value: Date | null) {
  return value ? new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(value) : "—";
}
