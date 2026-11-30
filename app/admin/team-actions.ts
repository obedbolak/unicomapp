"use server";

// The logic for these actions now runs on unicomteam-server
// (src/actions/team.ts, POST /api/actions/team/<name>).
// These wrappers keep the same names and signatures so forms and
// components did not change; callAction() replays revalidatePath /
// redirect / errors here.
import { callAction } from "@/lib/api.server";

export async function createTeamMember(formData: FormData): Promise<void> {
  return callAction<void>("team", "createTeamMember", [formData]);
}

export async function setUserRole(formData: FormData): Promise<void> {
  return callAction<void>("team", "setUserRole", [formData]);
}

export async function toggleUserActive(formData: FormData): Promise<void> {
  return callAction<void>("team", "toggleUserActive", [formData]);
}

export async function togglePartner(formData: FormData): Promise<void> {
  return callAction<void>("team", "togglePartner", [formData]);
}

export async function resetUserPassword(formData: FormData): Promise<void> {
  return callAction<void>("team", "resetUserPassword", [formData]);
}

export async function deleteTeamMember(formData: FormData): Promise<void> {
  return callAction<void>("team", "deleteTeamMember", [formData]);
}
