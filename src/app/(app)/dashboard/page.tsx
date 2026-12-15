import { prisma } from "@/server/db";
import { getSessionOrRedirect } from "@/server/session";

export const instant = false;
import Link from "next/link";

export default async function DashboardPage() {
  const { orgId } = await getSessionOrRedirect();

  const [projects, staff, departments, activePhases, completedPhases] = await Promise.all([
    prisma.project.count({ where: { orgId } }),
    prisma.staff.count({ where: { orgId } }),
    prisma.department.count({ where: { orgId } }),
    prisma.phase.count({ where: { project: { orgId }, status: "IN_PROGRESS" } }),
    prisma.phase.count({ where: { project: { orgId }, status: "COMPLETED" } }),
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
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-neutral-500">Your organisation at a glance.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href}
            className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:shadow">
            <p className="text-sm text-neutral-500">{s.label}</p>
            <p className="mt-1 text-3xl font-semibold">{s.value}</p>
          </Link>
        ))}
      </div>

      <section className="rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <h2 className="font-medium">Recent projects</h2>
          <Link href="/projects" className="text-sm text-neutral-500 underline hover:text-neutral-900">View all</Link>
        </div>
        {recentProjects.length === 0 ? (
          <p className="p-5 text-sm text-neutral-500">
            No projects yet.{" "}
            <Link href="/projects" className="underline">Create your first project</Link>
          </p>
        ) : (
          <ul className="divide-y divide-neutral-100">
            {recentProjects.map((p) => (
              <li key={p.id} className="flex items-center justify-between px-5 py-3">
                <Link href={`/projects/${p.id}`} className="text-sm font-medium hover:underline">{p.name}</Link>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-neutral-500">{p._count.phases} phases</span>
                  <StatusBadge status={p.status} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    PLANNED: "bg-neutral-100 text-neutral-600",
    IN_PROGRESS: "bg-blue-50 text-blue-700",
    ON_HOLD: "bg-amber-50 text-amber-700",
    COMPLETED: "bg-green-50 text-green-700",
    NOT_STARTED: "bg-neutral-100 text-neutral-600",
  };
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status] ?? styles.PLANNED}`}>
      {status.replaceAll("_", " ")}
    </span>
  );
}
