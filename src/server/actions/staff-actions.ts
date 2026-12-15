"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireOwner } from "@/server/session";
import * as service from "@/server/services/staff";
import { staffSchema } from "@/lib/validations/staff";
import type { ActionResult } from "./auth-actions";

function err(e: unknown): string {
  return e instanceof z.ZodError
    ? e.issues[0].message
    : e instanceof Error
      ? e.message
      : "Something went wrong";
}

export async function createStaff(input: unknown): Promise<ActionResult> {
  try {
    const { orgId } = await requireOwner();
    const data = staffSchema.parse(input);
    await service.createStaff(orgId, data);
    revalidatePath("/staff");
    return { ok: true, data: null };
  } catch (e) {
    return { ok: false, error: err(e) };
  }
}

export async function updateStaff(
  id: string,
  input: unknown,
): Promise<ActionResult> {
  try {
    const { orgId } = await requireOwner();
    const data = staffSchema.parse(input);
    await service.updateStaff(orgId, id, data);
    revalidatePath("/staff");
    return { ok: true, data: null };
  } catch (e) {
    return { ok: false, error: err(e) };
  }
}

export async function deleteStaff(id: string): Promise<ActionResult> {
  try {
    const { orgId } = await requireOwner();
    await service.deleteStaff(orgId, id);
    revalidatePath("/staff");
    return { ok: true, data: null };
  } catch {
    return { ok: false, error: "Something went wrong" };
  }
}
