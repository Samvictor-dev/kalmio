import { listStaff } from "@/server/services/staff";
import { listDepartments } from "@/server/services/departments";
import { getSessionOrRedirect } from "@/server/session";
import { StaffForm } from "./staff-form";
import { PageHeading } from "@/components/page-heading";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";

export const instant = false;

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
        <Card className="overflow-hidden">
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
              {staff.map((s) => (
                <tr key={s.id}>
                  <td className="px-5 py-3 font-medium">{s.name}</td>
                  <td className="px-5 py-3 text-muted-foreground">{s.email}</td>
                  <td className="px-5 py-3 text-muted-foreground">{s.role}</td>
                  <td className="px-5 py-3 text-muted-foreground">{s.department?.name ?? "—"}</td>
                  <td className="px-5 py-3 text-right">
                    <StaffForm
                      departments={departments.map((d) => ({ id: d.id, name: d.name }))}
                      existing={{
                        id: s.id, name: s.name, email: s.email, role: s.role,
                        phone: s.phone ?? "", departmentId: s.department?.name ? (departments.find((d) => d.name === s.department!.name)?.id ?? "") : "",
                      }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
