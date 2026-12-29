// proxy.ts (en la raíz del proyecto, mismo nivel que app/)
import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export default async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const isOnboardingRoute = request.nextUrl.pathname === "/complete-profile";

  if (!session.user.onboardingCompleted && !isOnboardingRoute) {
    const url = new URL("/complete-profile", request.url);
    url.searchParams.set("callbackURL", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/complete-profile"],
};