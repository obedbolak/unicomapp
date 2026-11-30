"use server";

// The logic for these actions now runs on unicomteam-server
// (src/actions/inbox.ts, POST /api/actions/inbox/<name>).
// These wrappers keep the same names and signatures so forms and
// components did not change; callAction() replays revalidatePath /
// redirect / errors here.
import { callAction } from "@/lib/api.server";

export async function updateMessageStatus(formData: FormData): Promise<void> {
  return callAction<void>("inbox", "updateMessageStatus", [formData]);
}

export async function claimMessage(formData: FormData): Promise<void> {
  return callAction<void>("inbox", "claimMessage", [formData]);
}
