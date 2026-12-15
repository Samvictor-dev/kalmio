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

  const existing = await prisma.user.findFirst({
    where: { email: { equals: email, mode: "insensitive" } },
  });
  if (existing) {
    return { ok: false, error: "Unable to create an account with those details." };
  }

  const passwordHash = await argon2.hash(password);

  try {
    await prisma.$transaction(async (tx) => {
      const org = await tx.organisation.create({ data: { name: organisation } });
      await tx.user.create({
        data: { name, email, passwordHash, orgId: org.id },
      });
    });
  } catch (error) {
    // The unique index is the source of truth and also closes the concurrent-signup race.
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return { ok: false, error: "Unable to create an account with those details." };
    }
    throw error;
  }

  try {
    await signIn("user-credentials", { email, password, redirect: false });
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
