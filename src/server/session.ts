// src/server/session.ts
import { auth } from "./auth";
import { prisma } from "./db";
import { redirect } from "next/navigation";

/** Resolve current membership from the database so stale JWTs cannot outlive an account. */
async function getCurrentPrincipal() {
  const session = await auth();
  if (!session?.user?.id || !session.user.orgId) return null;

  return prisma.user.findFirst({
    where: { id: session.user.id, orgId: session.user.orgId },
    select: { id: true, orgId: true, name: true, email: true },
  });
}

/** Use in Server Actions and services. Throws if not authenticated. */
export async function requireOrg() {
  const user = await getCurrentPrincipal();
  if (!user) throw new Error("Unauthorized");
  return { orgId: user.orgId, userId: user.id };
}

/** Use in layouts/pages. Redirects to login instead of throwing. */
export async function getSessionOrRedirect() {
  const user = await getCurrentPrincipal();
  if (!user) redirect("/login");
  return { orgId: user.orgId, user };
}
