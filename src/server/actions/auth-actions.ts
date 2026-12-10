"use server";

import argon2 from "argon2";
import { prisma } from "@/server/db";
import { signupSchema } from "@/lib/validations/auth";
import { signIn } from "@/server/auth";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";

export type ActionResult<T = unknown> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export async function signup(input: unknown): Promise<ActionResult> {
  const parsed = signupSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid input",
    };
  }
  const { name, email, organisation, password } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing)
    return { ok: false, error: "An account with this email already exists" };

  const passwordHash = await argon2.hash(password);

  await prisma.$transaction(async (tx) => {
    const org = await tx.organisation.create({ data: { name: organisation } });
    await tx.user.create({
      data: { name, email, passwordHash, orgId: org.id },
    });
  });

  try {
    await signIn("credentials", { email, password, redirect: false });
  } catch (e) {
    if (e instanceof AuthError)
      return {
        ok: false,
        error: "Could not sign you in. Please log in manually.",
      };
    throw e;
  }

  redirect("/dashboard");
}
