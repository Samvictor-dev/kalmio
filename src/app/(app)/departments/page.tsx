import { listDepartments } from "@/server/services/departments";
import { getSessionOrRedirect } from "@/server/session";
import { DepartmentForm } from "./department-form";

export const instant = false;

export default async function DepartmentsPage() {
  const { orgId } = await getSessionOrRedirect();
  const departments = await listDepartments(orgId);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Departments</h1>
          <p className="text-sm text-neutral-500">Structure your organisation.</p>
        </div>
        <DepartmentForm />
      </div>

      {departments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-12 text-center">
          <p className="text-sm text-neutral-500">No departments yet.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-200 text-left text-xs uppercase tracking-wide text-neutral-500">
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Description</th>
                <th className="px-5 py-3 font-medium">Staff</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {departments.map((d) => (
                <tr key={d.id}>
                  <td className="px-5 py-3 font-medium">{d.name}</td>
                  <td className="px-5 py-3 text-neutral-500">{d.description || "—"}</td>
                  <td className="px-5 py-3 text-neutral-500">{d._count.staff}</td>
                  <td className="px-5 py-3 text-right"><DepartmentForm existing={d} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
