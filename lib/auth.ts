import { headers } from "next/headers";

type UserRole = "ADMIN" | "STAFF" | "PARTNER";

export type SessionUser = {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  role: UserRole[];
  title: string | null;
  department: string | null;
};

type Session = { user: SessionUser };

function apiBase() {
  const base =
    process.env.API_BASE_URL ??
    (process.env.NODE_ENV === "production" ? "" : "http://localhost:3003");
  if (!base) throw new Error("API_BASE_URL must be set in production");
  return base.replace(/\/$/, "");
}

export async function getSession(): Promise<Session | null> {
  const requestHeaders = await headers();
  const cookie = requestHeaders.get("cookie");
  const response = await fetch(`${apiBase()}/api/auth/me`, {
    headers: cookie ? { cookie } : undefined,
    cache: "no-store",
  });
  if (response.status === 401) return null;
  if (!response.ok) {
    throw new Error(`API session lookup failed (${response.status})`);
  }
  const result = (await response.json()) as { user?: SessionUser | null };
  return result.user ? { user: result.user } : null;
}

export async function requireUser() {
  const session = await getSession();
  return session?.user?.id ? session.user : null;
}

export async function requireAdmin() {
  const user = await requireUser();
  return user?.role.includes("ADMIN") ? user : null;
}

export function isAdmin(role?: UserRole[] | null) {
  return !!role?.includes("ADMIN");
}
