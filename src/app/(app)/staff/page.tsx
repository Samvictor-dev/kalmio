import { listStaff } from "@/server/services/staff";
import { listDepartments } from "@/server/services/departments";
import { getSessionOrRedirect } from "@/server/session";
import { StaffForm } from "./staff-form";
import { PageHeading } from "@/components/page-heading";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";

export const instant = false;

type StaffMember = Awaited<ReturnType<typeof listStaff>>[number];
type DepartmentOption = { id: string; name: string };

export default async function StaffPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { orgId } = await getSessionOrRedirect();
  const { q } = await searchParams;
  const [staff, departments] = await Promise.all([
    listStaff(orgId, q),
    listDepartments(orgId),
  ]);

  return (
    <div className="space-y-6">
      <PageHeading title="Staff" description="Manage your team — records only for now, no logins.">
        <StaffForm departments={departments.map((d) => ({ id: d.id, name: d.name }))} />
      </PageHeading>

      <form className="max-w-sm">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search by name or email…"
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/40"
        />
      </form>

      {staff.length === 0 ? (
        <EmptyState
          title={q ? "No staff match your search" : "No staff yet"}
          description={q ? "Try another name or email." : "Add your first team member to get started."}
        />
      ) : (
        <>
          <ul className="space-y-3 xl:hidden">
            {staff.map((member) => (
              <li key={member.id}>
                <Card className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="truncate font-semibold tracking-tight">{member.name}</h2>
                      <p className="mt-0.5 text-sm text-muted-foreground">{member.role}</p>
                    </div>
                    <StaffEditAction member={member} departments={departments} />
                  </div>

                  <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-3">
                    <div className="col-span-2 min-w-0">
                      <dt className="text-xs text-muted-foreground">Email</dt>
                      <dd className="mt-0.5 truncate text-sm font-medium">{member.email}</dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-xs text-muted-foreground">Department</dt>
                      <dd className="mt-0.5 text-sm font-medium">{member.department?.name ?? "—"}</dd>
                    </div>
                  </dl>
                </Card>
              </li>
            ))}
          </ul>

          <Card className="hidden overflow-x-auto xl:block">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-5 py-3 font-medium">Name</th>
                  <th className="px-5 py-3 font-medium">Email</th>
                  <th className="px-5 py-3 font-medium">Role</th>
                  <th className="px-5 py-3 font-medium">Department</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {staff.map((member) => (
                  <tr key={member.id}>
                    <td className="px-5 py-3 font-medium">{member.name}</td>
                    <td className="px-5 py-3 text-muted-foreground">{member.email}</td>
                    <td className="px-5 py-3 text-muted-foreground">{member.role}</td>
                    <td className="px-5 py-3 text-muted-foreground">{member.department?.name ?? "—"}</td>
                    <td className="px-5 py-3 text-right">
                      <StaffEditAction member={member} departments={departments} />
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

function StaffEditAction({
  member,
  departments,
}: {
  member: StaffMember;
  departments: DepartmentOption[];
}) {
  return (
    <StaffForm
      departments={departments}
      existing={{
        id: member.id,
        name: member.name,
        email: member.email,
        role: member.role,
        phone: member.phone ?? "",
        departmentId: departments.find((department) => department.name === member.department?.name)?.id ?? "",
      }}
    />
  );
}
