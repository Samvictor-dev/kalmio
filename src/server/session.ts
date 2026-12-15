// src/server/session.ts
import { auth } from "./auth";
import { prisma } from "./db";
import { redirect } from "next/navigation";

/** Resolve current membership from the database so stale JWTs cannot outlive an account. */
async function getCurrentPrincipal() {
  const session = await auth();
  if (
    !session?.user?.id ||
    !session.user.orgId ||
    session.user.principalType !== "user"
  ) return null;

  return prisma.user.findFirst({
    where: { id: session.user.id, orgId: session.user.orgId },
    select: { id: true, orgId: true, name: true, email: true, role: true },
  });
}

/** Use in Server Actions and services. Throws if not authenticated. */
export async function requireOrg() {
  const user = await getCurrentPrincipal();
  if (!user) throw new Error("Unauthorized");
  return { orgId: user.orgId, userId: user.id };
}

/** Use for organisation changes that only an owner may perform. */
export async function requireOwner() {
  const user = await getCurrentPrincipal();
  if (!user) throw new Error("Unauthorized");
  if (user.role !== "OWNER") throw new Error("Forbidden");
  return { orgId: user.orgId, userId: user.id };
}

/** Use in layouts/pages. Redirects to login instead of throwing. */
export async function getSessionOrRedirect() {
  const user = await getCurrentPrincipal();
  if (!user) redirect("/login");
  return { orgId: user.orgId, user };
}

export async function getSuperAdminOrRedirect() {
  const session = await auth();
  if (!session?.user?.id || session.user.principalType !== "superadmin") {
    redirect("/superadmin/login");
  }

  const admin = await prisma.superAdmin.findUnique({
    where: { id: session.user.id },
    select: { id: true, name: true, email: true },
  });
  if (!admin) redirect("/superadmin/login");
  return admin;
}
