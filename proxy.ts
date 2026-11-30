// proxy.ts
// (Next.js 16 renamed the `middleware` file convention to `proxy`.)
// Gates the dashboards. /admin needs the ADMIN role; /dashboard needs any signed-in staff.
import { NextResponse, type NextRequest } from "next/server";

function apiBase() {
  const base =
    process.env.API_BASE_URL ??
    (process.env.NODE_ENV === "production" ? "" : "http://localhost:3003");
  if (!base) throw new Error("API_BASE_URL must be set in production");
  return base.replace(/\/$/, "");
}

export default async function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const response = await fetch(`${apiBase()}/api/auth/me`, {
    headers: { cookie: req.headers.get("cookie") ?? "" },
    cache: "no-store",
  });

  if (response.status === 401) {
    const signInUrl = new URL("/login", req.url);
    signInUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
    return NextResponse.redirect(signInUrl);
  }
  if (!response.ok) {
    throw new Error(`API session lookup failed (${response.status})`);
  }

  const { user } = (await response.json()) as {
    user: { role: string[] } | null;
  };
  if (!user) {
    const signInUrl = new URL("/login", req.url);
    signInUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
    return NextResponse.redirect(signInUrl);
  }

  if (pathname.startsWith("/admin") && !user.role.includes("ADMIN")) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*"],
};
