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
        <>
          <ul className="space-y-3 xl:hidden">
            {departments.map((department) => (
              <li key={department.id}>
                <Card className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="truncate font-semibold tracking-tight">{department.name}</h2>
                      {department.description && (
                        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                          {department.description}
                        </p>
                      )}
                    </div>
                    <DepartmentForm existing={department} />
                  </div>

                  <dl className="mt-4 border-t border-border pt-3">
                    <div>
                      <dt className="text-xs text-muted-foreground">Staff</dt>
                      <dd className="mt-0.5 text-sm font-medium">
                        {department._count.staff} {department._count.staff === 1 ? "person" : "people"}
                      </dd>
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
                  <th className="px-5 py-3 font-medium">Description</th>
                  <th className="px-5 py-3 font-medium">Staff</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {departments.map((department) => (
                  <tr key={department.id}>
                    <td className="px-5 py-3 font-medium">{department.name}</td>
                    <td className="px-5 py-3 text-muted-foreground">{department.description || "—"}</td>
                    <td className="px-5 py-3 text-muted-foreground">{department._count.staff}</td>
                    <td className="px-5 py-3 text-right">
                      <DepartmentForm existing={department} />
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
