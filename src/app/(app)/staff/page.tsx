import { listStaff } from "@/server/services/staff";
import { listDepartments } from "@/server/services/departments";
import { getSessionOrRedirect } from "@/server/session";

export const instant = false;
import { StaffForm } from "./staff-form";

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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Staff</h1>
          <p className="text-sm text-neutral-500">Manage your team — records only for now, no logins.</p>
        </div>
        <StaffForm departments={departments.map((d) => ({ id: d.id, name: d.name }))} />
      </div>

      <form className="max-w-sm">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search by name or email…"
          className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900"
        />
      </form>

      {staff.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-12 text-center">
          <p className="text-sm text-neutral-500">
            {q ? "No staff match your search." : "No staff yet — add your first team member."}
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-200 text-left text-xs uppercase tracking-wide text-neutral-500">
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Email</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Department</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {staff.map((s) => (
                <tr key={s.id}>
                  <td className="px-5 py-3 font-medium">{s.name}</td>
                  <td className="px-5 py-3 text-neutral-500">{s.email}</td>
                  <td className="px-5 py-3 text-neutral-500">{s.role}</td>
                  <td className="px-5 py-3 text-neutral-500">{s.department?.name ?? "—"}</td>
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
        </div>
      )}
    </div>
  );
}
