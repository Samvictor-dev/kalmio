import { prisma } from "@/server/db";
import type { DepartmentInput } from "@/lib/validations/department";

export async function listDepartments(orgId: string) {
  return prisma.department.findMany({
    where: { orgId },
    orderBy: { name: "asc" },
    include: { _count: { select: { staff: true } } },
  });
}

export async function createDepartment(orgId: string, data: DepartmentInput) {
  try {
    return await prisma.department.create({ data: { ...data, orgId } });
  } catch (e: any) {
    if (e?.code === "P2002")
      throw new Error("A department with this name already exists");
    throw e;
  }
}

export async function updateDepartment(
  orgId: string,
  id: string,
  data: DepartmentInput,
) {
  try {
    return await prisma.department.update({ where: { id, orgId }, data });
  } catch (e: any) {
    if (e?.code === "P2002")
      throw new Error("A department with this name already exists");
    if (e?.code === "P2025") throw new Error("Department not found");
    throw e;
  }
}

export async function deleteDepartment(orgId: string, id: string) {
  await prisma.department.deleteMany({ where: { id, orgId } });
}
