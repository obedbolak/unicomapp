"use server";

// The logic for these actions now runs on unicomteam-server
// (src/actions/settings.ts, POST /api/actions/settings/<name>).
// These wrappers keep the same names and signatures so forms and
// components did not change; callAction() replays revalidatePath /
// redirect / errors here.
import { callAction } from "@/lib/api.server";

export async function updateProfile(formData: FormData): Promise<void> {
  return callAction<void>("settings", "updateProfile", [formData]);
}

export async function updateAvatar(url: string): Promise<void> {
  return callAction<void>("settings", "updateAvatar", [url]);
}

export async function removeAvatar(): Promise<void> {
  return callAction<void>("settings", "removeAvatar", []);
}

export async function changePassword(formData: FormData): Promise<void> {
  return callAction<void>("settings", "changePassword", [formData]);
}

export async function signOutEverywhere(): Promise<void> {
  return callAction<void>("settings", "signOutEverywhere", []);
}

export async function updateNotificationPrefs(formData: FormData): Promise<void> {
  return callAction<void>("settings", "updateNotificationPrefs", [formData]);
}

export async function updateOrgSettings(formData: FormData): Promise<void> {
  return callAction<void>("settings", "updateOrgSettings", [formData]);
}
