// src/types/next-auth.d.ts
import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      orgId?: string;
      role?: "OWNER" | "MEMBER";
      principalType: "user" | "superadmin";
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    userId?: string;
    orgId?: string;
    role?: "OWNER" | "MEMBER";
    principalType?: "user" | "superadmin";
  }
}
