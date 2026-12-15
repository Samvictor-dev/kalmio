import "server-only";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import argon2 from "argon2";
import { prisma } from "./db";
import { authConfig } from "./auth.config";
import { loginSchema } from "@/lib/validations/auth";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      id: "user-credentials",
      name: "User credentials",
      credentials: { email: {}, password: {} },
      authorize: async (credentials) => {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const user = await prisma.user.findFirst({
          where: { email: { equals: parsed.data.email, mode: "insensitive" } },
        });
        if (!user) return null;

        const valid = await argon2.verify(
          user.passwordHash,
          parsed.data.password,
        );
        if (!valid) return null;

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          orgId: user.orgId,
          role: user.role,
          principalType: "user" as const,
        };
      },
    }),
    Credentials({
      id: "superadmin-credentials",
      name: "Superadmin credentials",
      credentials: { email: {}, password: {} },
      authorize: async (credentials) => {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const admin = await prisma.superAdmin.findFirst({
          where: { email: { equals: parsed.data.email, mode: "insensitive" } },
        });
        if (!admin) return null;

        const valid = await argon2.verify(admin.passwordHash, parsed.data.password);
        if (!valid) return null;

        return {
          id: admin.id,
          name: admin.name,
          email: admin.email,
          principalType: "superadmin" as const,
        };
      },
    }),
  ],
});
