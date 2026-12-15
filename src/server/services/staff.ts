import { prisma } from "@/server/db";
import type { StaffInput } from "@/lib/validations/staff";

export async function listStaff(orgId: string, query?: string) {
  return prisma.staff.findMany({
    where: {
      orgId,
      ...(query
        ? {
            OR: [{ name: { contains: query } }, { email: { contains: query } }],
          }
        : {}),
    },
    orderBy: { name: "asc" },
    include: { department: { select: { name: true } } },
    take: 50,
  });
}

export async function listStaffForAssignment(orgId: string) {
  return prisma.staff.findMany({
    where: { orgId },
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });
}

export async function createStaff(orgId: string, data: StaffInput) {
  const { departmentId, phone, ...rest } = data;
  try {
    return await prisma.staff.create({
      data: {
        ...rest,
        phone: phone || null,
        departmentId: departmentId || null,
        orgId,
      },
    });
  } catch (e: any) {
    if (e?.code === "P2002")
      throw new Error("A staff member with this email already exists");
    throw e;
  }
}

export async function updateStaff(orgId: string, id: string, data: StaffInput) {
  const { departmentId, phone, ...rest } = data;
  try {
    return await prisma.staff.update({
      where: { id, orgId },
      data: {
        ...rest,
        phone: phone || null,
        departmentId: departmentId || null,
      },
    });
  } catch (e: any) {
    if (e?.code === "P2002")
      throw new Error("A staff member with this email already exists");
    if (e?.code === "P2025") throw new Error("Staff member not found");
    throw e;
  }
}

export async function deleteStaff(orgId: string, id: string) {
  await prisma.staff.deleteMany({ where: { id, orgId } });
}
