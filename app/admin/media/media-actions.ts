"use server";

// The logic for these actions now runs on unicomteam-server
// (src/actions/media.ts, POST /api/actions/media/<name>).
// These wrappers keep the same names and signatures so forms and
// components did not change; callAction() replays revalidatePath /
// redirect / errors here.
import { callAction } from "@/lib/api.server";

export async function deleteMediaAction(uploadId: string): Promise<{ success: boolean; error?: string }> {
  return callAction<{ success: boolean; error?: string }>("media", "deleteMediaAction", [uploadId]);
}
