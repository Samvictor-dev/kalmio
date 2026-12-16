import Link from "next/link";
import { notFound } from "next/navigation";
import { getSessionOrRedirect } from "@/server/session";
import { getProject } from "@/server/services/projects";
import { listStaffForAssignment } from "@/server/services/staff";
import { ProjectForm } from "../project-form";
import { AssignStaff } from "./assign-staff";
import { PhaseForm } from "./phase-form";
import { PageHeading } from "@/components/page-heading";
import { ProjectStatusBadge } from "@/components/project-status-badge";
import { Card, CardHeader } from "@/components/ui/card";

export const instant = false;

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
      <Link href="/projects" className="text-sm text-muted-foreground hover:text-foreground">← All projects</Link>
      <PageHeading
        title={project.name}
        description={`${formatDate(project.startDate)} – ${formatDate(project.endDate)}`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <ProjectStatusBadge status={project.status} />
          {canManage && <ProjectForm existing={project} />}
        </div>
      </PageHeading>
      {project.description && (
        <p className="max-w-3xl whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
          {project.description}
        </p>
      )}

      <Card className="overflow-hidden">
        <CardHeader className="flex items-center justify-between gap-3">
          <div><h2 className="font-semibold">Phases</h2><p className="mt-1 text-xs text-muted-foreground">{project.phases.filter((phase) => phase.status === "COMPLETED").length} of {project.phases.length} completed</p></div>
          {canManage && <PhaseForm projectId={project.id} />}
        </CardHeader>
        {project.phases.length === 0 ? (
          <p className="p-6 text-sm text-muted-foreground">No phases yet. Add phases to break this project into steps.</p>
        ) : (
          <ol className="divide-y divide-border">
            {project.phases.map((phase, index) => (
              <li key={phase.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium">{index + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{phase.name}</p>
                  {phase.description && <p className="mt-1 text-xs text-muted-foreground">{phase.description}</p>}
                  {(phase.startDate || phase.endDate) && <p className="mt-1 text-xs text-muted-foreground">{formatDate(phase.startDate)} – {formatDate(phase.endDate)}</p>}
                </div>
                <ProjectStatusBadge status={phase.status} />
                {canManage && <PhaseForm projectId={project.id} existing={phase} />}
              </li>
            ))}
          </ol>
        )}
      </Card>

      <Card className="overflow-hidden">
        <CardHeader className="flex items-center justify-between gap-3">
          <div><h2 className="font-semibold">Assigned staff</h2><p className="mt-1 text-xs text-muted-foreground">{project.staff.length} assigned</p></div>
          {canManage && staff.length > 0 && <AssignStaff projectId={project.id} staff={staff.map(({ id, name }) => ({ id, name }))} assignedIds={assignedIds} />}
        </CardHeader>
        {project.staff.length === 0 ? (
          <p className="p-6 text-sm text-muted-foreground">No staff assigned to this project.</p>
        ) : (
          <ul className="divide-y divide-border">
            {project.staff.map(({ staff: member }) => (
              <li key={member.id} className="flex items-center justify-between px-5 py-3">
                <span className="text-sm font-medium">{member.name}</span><span className="text-xs text-muted-foreground">{member.role}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

function formatDate(value: Date | null) {
  return value ? new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(value) : "No date";
}
