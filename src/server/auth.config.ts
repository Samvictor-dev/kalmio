import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  providers: [],
  session: {
    strategy: "jwt",
    // Keep stolen browser sessions short-lived. Auth.js refreshes active sessions.
    maxAge: 60 * 60 * 12,
  },
  pages: { signIn: "/login" },
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.userId = user.id;
        const principal = user as {
          orgId?: string;
          role?: "OWNER" | "MEMBER";
          principalType?: "user" | "superadmin";
        };
        token.orgId = principal.orgId;
        token.role = principal.role;
        token.principalType = principal.principalType ?? "user";
      }
      return token;
    },
    session({ session, token }) {
      session.user.id = token.userId as string;
      session.user.orgId = token.orgId;
      session.user.role = token.role;
      session.user.principalType = token.principalType ?? "user";
      return session;
    },
  },
} satisfies NextAuthConfig;
