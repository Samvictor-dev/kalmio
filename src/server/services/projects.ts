import { prisma } from "@/server/db";
import type { ProjectInput, PhaseInput } from "@/lib/validations/project";

export async function listProjects(orgId: string, status?: string) {
  return prisma.project.findMany({
    where: { orgId, ...(status ? { status: status as any } : {}) },
    orderBy: { createdAt: "desc" },
    include: {
      phases: { select: { id: true, status: true } },
      _count: { select: { staff: true } },
    },
  });
}

export async function getProject(orgId: string, id: string) {
  const project = await prisma.project.findFirst({
    where: { id, orgId },
    include: {
      phases: { orderBy: { orderIndex: "asc" } },
      staff: {
        include: { staff: { select: { id: true, name: true, role: true } } },
      },
    },
  });
  if (!project) throw new Error("Project not found");
  return project;
}

export async function createProject(orgId: string, data: ProjectInput) {
  const { startDate, endDate, ...rest } = data;
  return prisma.project.create({
    data: {
      ...rest,
      startDate: startDate ?? null,
      endDate: endDate ?? null,
      orgId,
    },
  });
}

export async function updateProject(
  orgId: string,
  id: string,
  data: ProjectInput,
) {
  const { startDate, endDate, ...rest } = data;
  try {
    return await prisma.project.update({
      where: { id, orgId },
      data: { ...rest, startDate: startDate ?? null, endDate: endDate ?? null },
    });
  } catch (e: any) {
    if (e?.code === "P2025") throw new Error("Project not found");
    throw e;
  }
}

export async function deleteProject(orgId: string, id: string) {
  await prisma.project.deleteMany({ where: { id, orgId } });
}

export async function createPhase(
  orgId: string,
  projectId: string,
  data: PhaseInput,
) {
  await assertProjectOwnership(orgId, projectId);
  const max = await prisma.phase.aggregate({
    where: { projectId },
    _max: { orderIndex: true },
  });
  const { startDate, endDate, ...rest } = data;
  return prisma.phase.create({
    data: {
      ...rest,
      startDate: startDate ?? null,
      endDate: endDate ?? null,
      projectId,
      orderIndex: (max._max.orderIndex ?? -1) + 1,
    },
  });
}

export async function updatePhase(
  orgId: string,
  phaseId: string,
  data: PhaseInput,
) {
  const phase = await prisma.phase.findFirst({
    where: { id: phaseId, project: { orgId } },
  });
  if (!phase) throw new Error("Phase not found");
  const { startDate, endDate, ...rest } = data;
  return prisma.phase.update({
    where: { id: phaseId },
    data: { ...rest, startDate: startDate ?? null, endDate: endDate ?? null },
  });
}

export async function deletePhase(orgId: string, phaseId: string) {
  await prisma.phase.deleteMany({
    where: { id: phaseId, project: { orgId } },
  });
}

export async function assignStaff(
  orgId: string,
  projectId: string,
  staffIds: string[],
) {
  await assertProjectOwnership(orgId, projectId);
  // ensure all staff belong to this org
  const count = await prisma.staff.count({
    where: { orgId, id: { in: staffIds } },
  });
  if (count !== staffIds.length) throw new Error("Invalid staff selection");
  await prisma.projectStaff.createMany({
    data: staffIds.map((staffId) => ({ projectId, staffId })),
    skipDuplicates: true,
  });
}

async function assertProjectOwnership(orgId: string, projectId: string) {
  const p = await prisma.project.findFirst({
    where: { id: projectId, orgId },
    select: { id: true },
  });
  if (!p) throw new Error("Project not found");
}
