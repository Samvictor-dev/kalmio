import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/server/auth.config";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const principalType = req.auth?.user?.principalType;
  const isSuperAdminPath = req.nextUrl.pathname.startsWith("/superadmin");
  const isSuperAdminLogin = req.nextUrl.pathname === "/superadmin/login";

  if (isSuperAdminPath) {
    if (!isLoggedIn && !isSuperAdminLogin) {
      return NextResponse.redirect(new URL("/superadmin/login", req.nextUrl));
    }
    if (isLoggedIn && principalType !== "superadmin") {
      return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
    }
    if (isLoggedIn && isSuperAdminLogin) {
      return NextResponse.redirect(new URL("/superadmin", req.nextUrl));
    }
    return;
  }

  if (principalType === "superadmin") {
    return NextResponse.redirect(new URL("/superadmin", req.nextUrl));
  }

  const isAuthPage = ["/login", "/signup"].includes(req.nextUrl.pathname);
  const isLandingPage = req.nextUrl.pathname === "/";

  if (!isLoggedIn && !isAuthPage && !isLandingPage) {
    const callbackUrl = `${req.nextUrl.pathname}${req.nextUrl.search}`;
    const loginUrl = new URL("/login", req.nextUrl);
    loginUrl.searchParams.set("callbackUrl", callbackUrl);
    return NextResponse.redirect(loginUrl);
  }
  if (isLoggedIn && isAuthPage) {
    return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
  }
});

export const config = {
  matcher: ["/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\.(?:avif|gif|jpe?g|png|svg|webp)$).*)"],
};
