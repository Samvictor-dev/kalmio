"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireOwner } from "@/server/session";
import * as service from "@/server/services/projects";
import { projectSchema, phaseSchema } from "@/lib/validations/project";
import type { ActionResult } from "./auth-actions";

function err(e: unknown): string {
  return e instanceof z.ZodError
    ? e.issues[0].message
    : e instanceof Error
      ? e.message
      : "Something went wrong";
}

// ─── Projects ───
export async function createProject(input: unknown): Promise<ActionResult> {
  try {
    const { orgId } = await requireOwner();
    await service.createProject(orgId, projectSchema.parse(input));
    revalidatePath("/projects");
    return { ok: true, data: null };
  } catch (e) {
    return { ok: false, error: err(e) };
  }
}

export async function updateProject(
  id: string,
  input: unknown,
): Promise<ActionResult> {
  try {
    const { orgId } = await requireOwner();
    await service.updateProject(orgId, id, projectSchema.parse(input));
    revalidatePath("/projects");
    revalidatePath(`/projects/${id}`);
    return { ok: true, data: null };
  } catch (e) {
    return { ok: false, error: err(e) };
  }
}

export async function deleteProject(id: string): Promise<ActionResult> {
  try {
    const { orgId } = await requireOwner();
    await service.deleteProject(orgId, id);
    revalidatePath("/projects");
    return { ok: true, data: null };
  } catch {
    return { ok: false, error: "Something went wrong" };
  }
}

// ─── Phases ───
export async function createPhase(
  projectId: string,
  input: unknown,
): Promise<ActionResult> {
  try {
    const { orgId } = await requireOwner();
    await service.createPhase(orgId, projectId, phaseSchema.parse(input));
    revalidatePath(`/projects/${projectId}`);
    return { ok: true, data: null };
  } catch (e) {
    return { ok: false, error: err(e) };
  }
}

export async function updatePhase(
  phaseId: string,
  projectId: string,
  input: unknown,
): Promise<ActionResult> {
  try {
    const { orgId } = await requireOwner();
    await service.updatePhase(orgId, phaseId, phaseSchema.parse(input));
    revalidatePath(`/projects/${projectId}`);
    return { ok: true, data: null };
  } catch (e) {
    return { ok: false, error: err(e) };
  }
}

export async function deletePhase(
  phaseId: string,
  projectId: string,
): Promise<ActionResult> {
  try {
    const { orgId } = await requireOwner();
    await service.deletePhase(orgId, phaseId);
    revalidatePath(`/projects/${projectId}`);
    return { ok: true, data: null };
  } catch {
    return { ok: false, error: "Something went wrong" };
  }
}

export async function assignStaff(
  projectId: string,
  staffIds: string[],
): Promise<ActionResult> {
  try {
    const { orgId } = await requireOwner();
    await service.assignStaff(orgId, projectId, staffIds);
    revalidatePath(`/projects/${projectId}`);
    return { ok: true, data: null };
  } catch (e) {
    return { ok: false, error: err(e) };
  }
}
