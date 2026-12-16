import { prisma } from "@/server/db";
import { getSessionOrRedirect } from "@/server/session";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { ProjectStatusBadge } from "@/components/project-status-badge";
import { Card, CardHeader, cardClassName } from "@/components/ui/card";

export const instant = false;

export default async function DashboardPage() {
  const { orgId } = await getSessionOrRedirect();

  const [projects, staff, departments, activePhases] = await Promise.all([
    prisma.project.count({ where: { orgId } }),
    prisma.staff.count({ where: { orgId } }),
    prisma.department.count({ where: { orgId } }),
    prisma.phase.count({ where: { project: { orgId }, status: "IN_PROGRESS" } }),
  ]);

  const recentProjects = await prisma.project.findMany({
    where: { orgId },
    orderBy: { createdAt: "desc" },
    take: 5,
    include: { _count: { select: { phases: true } } },
  });

  const stats = [
    { label: "Projects", value: projects, href: "/projects" },
    { label: "Staff", value: staff, href: "/staff" },
    { label: "Departments", value: departments, href: "/departments" },
    { label: "Phases in progress", value: activePhases, href: "/projects" },
  ];

  return (
    <div className="space-y-8">
      <PageHeading title="Dashboard" description="Your organisation at a glance." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className={`${cardClassName} block p-5 transition hover:shadow-md`}
          >
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="mt-1 text-3xl font-semibold">{s.value}</p>
          </Link>
        ))}
      </div>

      <Card className="overflow-hidden">
        <CardHeader className="flex items-center justify-between">
          <h2 className="font-medium">Recent projects</h2>
          <Link href="/projects" className="text-sm text-muted-foreground underline hover:text-foreground">View all</Link>
        </CardHeader>
        {recentProjects.length === 0 ? (
          <p className="p-5 text-sm text-muted-foreground">
            No projects yet.{" "}
            <Link href="/projects" className="underline">Create your first project</Link>
          </p>
        ) : (
          <ul className="divide-y divide-border">
            {recentProjects.map((p) => (
              <li key={p.id} className="flex items-center justify-between px-5 py-3">
                <Link href={`/projects/${p.id}`} className="text-sm font-medium text-foreground hover:underline">{p.name}</Link>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">{p._count.phases} phases</span>
                  <ProjectStatusBadge status={p.status} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
