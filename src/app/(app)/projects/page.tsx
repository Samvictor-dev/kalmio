import Link from "next/link";
import { getSessionOrRedirect } from "@/server/session";
import { listProjects } from "@/server/services/projects";
import { ProjectForm } from "./project-form";
import { PageHeading } from "@/components/page-heading";
import { ProjectStatusBadge } from "@/components/project-status-badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";

export const instant = false;

export default async function ProjectsPage() {
  const { orgId, user } = await getSessionOrRedirect();
  const projects = await listProjects(orgId);
  const canManage = user.role === "OWNER";

  return (
    <div className="space-y-6">
      <PageHeading title="Projects" description="Plan work, track phases, and coordinate your team.">
        {canManage && <ProjectForm />}
      </PageHeading>

      {projects.length === 0 ? (
        <EmptyState
          title="No projects yet"
          description="Create a project to organise work into phases."
        />
      ) : (
        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th className="px-5 py-3 font-medium">Project</th><th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Phases</th><th className="px-5 py-3 font-medium">Staff</th>
              <th className="px-5 py-3 font-medium">Timeline</th>
            </tr></thead>
            <tbody className="divide-y divide-border">
              {projects.map((project) => (
                <tr key={project.id} className="hover:bg-muted/60">
                  <td className="px-5 py-4">
                    <Link href={`/projects/${project.id}`} className="font-medium hover:underline">{project.name}</Link>
                    {project.description && <p className="mt-1 max-w-lg truncate text-xs text-muted-foreground">{project.description}</p>}
                  </td>
                  <td className="px-5 py-4"><ProjectStatusBadge status={project.status} /></td>
                  <td className="px-5 py-4 text-muted-foreground">{project.phases.filter((phase) => phase.status === "COMPLETED").length}/{project.phases.length}</td>
                  <td className="px-5 py-4 text-muted-foreground">{project._count.staff}</td>
                  <td className="px-5 py-4 text-xs text-muted-foreground">{formatDate(project.startDate)} – {formatDate(project.endDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}

function formatDate(value: Date | null) {
  return value ? new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(value) : "—";
}
