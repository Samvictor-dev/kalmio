import { listDepartments } from "@/server/services/departments";
import { getSessionOrRedirect } from "@/server/session";
import { DepartmentForm } from "./department-form";
import { PageHeading } from "@/components/page-heading";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";

export const instant = false;

export default async function DepartmentsPage() {
  const { orgId } = await getSessionOrRedirect();
  const departments = await listDepartments(orgId);

  return (
    <div className="space-y-6">
      <PageHeading title="Departments" description="Structure your organisation.">
        <DepartmentForm />
      </PageHeading>

      {departments.length === 0 ? (
        <EmptyState title="No departments yet" description="Create departments to organise your team." />
      ) : (
        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Description</th>
                <th className="px-5 py-3 font-medium">Staff</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {departments.map((d) => (
                <tr key={d.id}>
                  <td className="px-5 py-3 font-medium">{d.name}</td>
                  <td className="px-5 py-3 text-muted-foreground">{d.description || "—"}</td>
                  <td className="px-5 py-3 text-muted-foreground">{d._count.staff}</td>
                  <td className="px-5 py-3 text-right"><DepartmentForm existing={d} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
