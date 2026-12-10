// src/server/session.ts
import { auth } from "./auth";
import { redirect } from "next/navigation";

/** Use in Server Actions and services. Throws if not authenticated. */
export async function requireOrg() {
  const session = await auth();
  if (!session?.user?.orgId) throw new Error("Unauthorized");
  return { orgId: session.user.orgId, userId: session.user.id };
}

/** Use in layouts/pages. Redirects to login instead of throwing. */
export async function getSessionOrRedirect() {
  const session = await auth();
  if (!session?.user?.orgId) redirect("/login");
  return { orgId: session.user.orgId, user: session.user };
}
