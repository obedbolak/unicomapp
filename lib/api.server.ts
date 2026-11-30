// Server-side helpers for talking to unicomteam-server from Next.js server
// components and server actions. The browser's cookie is forwarded so the API
// sees the same signed-in user. Server-only: imports next/headers.
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { decode } from "@/lib/transport";

export function apiBase() {
  const base =
    process.env.API_BASE_URL ??
    (process.env.NODE_ENV === "production" ? "" : "http://localhost:3003");
  if (!base) throw new Error("API_BASE_URL must be set in production");
  return base.replace(/\/$/, "");
}

async function forwardedHeaders(): Promise<Record<string, string>> {
  const incoming = await headers();
  const out: Record<string, string> = {};
  const cookie = incoming.get("cookie");
  if (cookie) out.cookie = cookie;
  const ip = incoming.get("x-forwarded-for") ?? incoming.get("x-real-ip");
  if (ip) out["x-forwarded-for"] = ip;
  const ua = incoming.get("user-agent");
  if (ua) out["user-agent"] = ua;
  return out;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
  }
}

function errorDetail(bodyText: string, fallback: string) {
  try {
    const body = JSON.parse(bodyText) as { error?: string };
    return body.error || bodyText || fallback;
  } catch {
    return bodyText || fallback;
  }
}

/** GET a JSON endpoint on the API server. Dates come back as Date objects. */
export async function serverApiGet<T>(path: string): Promise<T> {
  const response = await fetch(`${apiBase()}${path}`, {
    headers: await forwardedHeaders(),
    cache: "no-store",
  });
  const bodyText = await response.text();
  if (!response.ok) {
    throw new ApiError(
      `API request for ${path} failed (${response.status}): ${errorDetail(bodyText, response.statusText)}`,
      response.status,
    );
  }
  return decode<T>(bodyText);
}

/**
 * Like serverApiGet, but a 404 from the API renders this route's not-found
 * page (what `notFound()` after a missing Prisma row used to do).
 */
export async function serverApiGetOrNotFound<T>(path: string): Promise<T> {
  try {
    return await serverApiGet<T>(path);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) notFound();
    throw err;
  }
}

type ActionReply = {
  ok: boolean;
  result?: unknown;
  redirect?: string;
  error?: string;
  notFound?: boolean;
  revalidate?: Array<{ path: string; type?: "page" | "layout" }>;
};

/**
 * Runs a server action on the API server (POST /api/actions/:module/:action)
 * and reproduces its Next.js side effects here: revalidatePath() for every
 * path it touched, then redirect() or a thrown Error, just like before.
 */
export async function callAction<T = void>(
  module: string,
  action: string,
  args: unknown[] = [],
): Promise<T> {
  const body = new FormData();
  const encodedArgs = args.map((arg) => {
    if (arg instanceof FormData) {
      for (const [key, value] of arg.entries()) body.append(key, value);
      return { $form: true };
    }
    return arg === undefined ? null : arg;
  });
  body.set("__args", JSON.stringify(encodedArgs));

  const response = await fetch(
    `${apiBase()}/api/actions/${encodeURIComponent(module)}/${encodeURIComponent(action)}`,
    {
      method: "POST",
      headers: await forwardedHeaders(),
      body,
      cache: "no-store",
    },
  );
  const text = await response.text();
  let reply: ActionReply;
  try {
    reply = decode<ActionReply>(text);
  } catch {
    throw new Error(`Action ${module}.${action} failed (${response.status})`);
  }

  for (const { path, type } of reply.revalidate ?? []) revalidatePath(path, type);

  if (reply.notFound) notFound();
  if (!reply.ok) throw new Error(reply.error || `Action ${module}.${action} failed`);
  if (reply.redirect) redirect(reply.redirect);
  return reply.result as T;
}
