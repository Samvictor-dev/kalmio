import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { getSessionOrRedirect } from "@/server/session";
import { listProjects } from "@/server/services/projects";
import { ProjectForm } from "./project-form";
import { PageHeading } from "@/components/page-heading";
import { ProjectStatusBadge } from "@/components/project-status-badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";

export const instant = false;

type Project = Awaited<ReturnType<typeof listProjects>>[number];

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
        <>
          <ul className="space-y-3 xl:hidden">
            {projects.map((project) => (
              <li key={project.id}>
                <MobileProjectCard project={project} />
              </li>
            ))}
          </ul>

          <Card className="hidden overflow-x-auto xl:block">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-5 py-3 font-medium">Project</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Phases</th>
                  <th className="px-5 py-3 font-medium">Staff</th>
                  <th className="px-5 py-3 font-medium">Timeline</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {projects.map((project) => (
                  <tr key={project.id} className="hover:bg-muted/60">
                    <td className="px-5 py-4">
                      <Link href={`/projects/${project.id}`} className="font-medium hover:underline">
                        {project.name}
                      </Link>
                      {project.description && (
                        <p className="mt-1 max-w-lg truncate text-xs text-muted-foreground">
                          {project.description}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <ProjectStatusBadge status={project.status} />
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">
                      {getCompletedPhaseCount(project)}/{project.phases.length}
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">{project._count.staff}</td>
                    <td className="px-5 py-4 text-xs text-muted-foreground">
                      {formatDate(project.startDate)} – {formatDate(project.endDate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </>
      )}
    </div>
  );
}

function MobileProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="group block rounded-2xl border border-border bg-card p-4 shadow-sm transition hover:border-primary/30 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate font-semibold tracking-tight">{project.name}</h2>
          {project.description && (
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
              {project.description}
            </p>
          )}
        </div>
        <ProjectStatusBadge status={project.status} />
      </div>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-y-3 border-t border-border pt-3">
        <div>
          <dt className="text-xs text-muted-foreground">Phases</dt>
          <dd className="mt-0.5 text-sm font-medium">
            {getCompletedPhaseCount(project)} of {project.phases.length} complete
          </dd>
        </div>
        <div className="text-right">
          <dt className="text-xs text-muted-foreground">Team</dt>
          <dd className="mt-0.5 text-sm font-medium">
            {project._count.staff} {project._count.staff === 1 ? "person" : "people"}
          </dd>
        </div>
        <div className="w-full">
          <div className="flex items-center justify-between gap-3">
            <div>
              <dt className="text-xs text-muted-foreground">Timeline</dt>
              <dd className="mt-0.5 text-sm font-medium">
                {formatDate(project.startDate)} – {formatDate(project.endDate)}
              </dd>
            </div>
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              size={18}
              aria-hidden="true"
              className="shrink-0 text-muted-foreground/60 transition group-hover:translate-x-0.5 group-hover:text-primary"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}

function getCompletedPhaseCount(project: Project) {
  return project.phases.filter((phase) => phase.status === "COMPLETED").length;
}

function formatDate(value: Date | null) {
  return value ? new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(value) : "—";
}
