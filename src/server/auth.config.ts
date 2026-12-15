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
        token.orgId = (user as { orgId: string }).orgId;
      }
      return token;
    },
    session({ session, token }) {
      session.user.id = token.userId as string;
      session.user.orgId = token.orgId as string;
      return session;
    },
  },
} satisfies NextAuthConfig;
