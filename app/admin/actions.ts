"use server";

// The logic for these actions now runs on unicomteam-server
// (src/actions/admin.ts, POST /api/actions/admin/<name>).
// These wrappers keep the same names and signatures so forms and
// components did not change; callAction() replays revalidatePath /
// redirect / errors here.
import { callAction } from "@/lib/api.server";

export async function updateEnrollmentStatus(formData: FormData): Promise<void> {
  return callAction<void>("admin", "updateEnrollmentStatus", [formData]);
}

export async function saveEnrollmentNote(formData: FormData): Promise<void> {
  return callAction<void>("admin", "saveEnrollmentNote", [formData]);
}

export async function updatePaymentStatus(formData: FormData): Promise<void> {
  return callAction<void>("admin", "updatePaymentStatus", [formData]);
}

export async function recordPayment(formData: FormData): Promise<void> {
  return callAction<void>("admin", "recordPayment", [formData]);
}

export async function issueCertificate(formData: FormData): Promise<void> {
  return callAction<void>("admin", "issueCertificate", [formData]);
}

export async function setCertificateStatus(formData: FormData): Promise<void> {
  return callAction<void>("admin", "setCertificateStatus", [formData]);
}

export async function createProject(formData: FormData): Promise<void> {
  return callAction<void>("admin", "createProject", [formData]);
}

export async function updateProject(formData: FormData): Promise<void> {
  return callAction<void>("admin", "updateProject", [formData]);
}

export async function deleteProject(formData: FormData): Promise<void> {
  return callAction<void>("admin", "deleteProject", [formData]);
}

export async function updateProjectStatus(formData: FormData): Promise<void> {
  return callAction<void>("admin", "updateProjectStatus", [formData]);
}

export async function createTask(formData: FormData): Promise<void> {
  return callAction<void>("admin", "createTask", [formData]);
}

export async function toggleProjectPublished(formData: FormData): Promise<void> {
  return callAction<void>("admin", "toggleProjectPublished", [formData]);
}

export async function updateTaskStatus(formData: FormData): Promise<void> {
  return callAction<void>("admin", "updateTaskStatus", [formData]);
}
