"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/server/db";
import { requireOwner } from "@/server/session";
import * as service from "@/server/services/departments";
import { departmentSchema } from "@/lib/validations/department";
import type { ActionResult } from "./auth-actions";

export async function createDepartment(input: unknown): Promise<ActionResult> {
  try {
    const { orgId } = await requireOwner();
    const data = departmentSchema.parse(input);
    await service.createDepartment(orgId, data);
    revalidatePath("/departments");
    return { ok: true, data: null };
  } catch (e) {
    return {
      ok: false,
      error:
        e instanceof z.ZodError
          ? e.issues[0].message
          : e instanceof Error
            ? e.message
            : "Something went wrong",
    };
  }
}

export async function updateDepartment(
  id: string,
  input: unknown,
): Promise<ActionResult> {
  try {
    const { orgId } = await requireOwner();
    const data = departmentSchema.parse(input);
    await service.updateDepartment(orgId, id, data);
    revalidatePath("/departments");
    return { ok: true, data: null };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Something went wrong",
    };
  }
}

export async function deleteDepartment(id: string): Promise<ActionResult> {
  try {
    const { orgId } = await requireOwner();
    await service.deleteDepartment(orgId, id);
    revalidatePath("/departments");
    return { ok: true, data: null };
  } catch (e) {
    return { ok: false, error: "Something went wrong" };
  }
}
