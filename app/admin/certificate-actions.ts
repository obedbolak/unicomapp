"use server";

// The logic for these actions now runs on unicomteam-server
// (src/actions/certificates.ts, POST /api/actions/certificates/<name>).
// These wrappers keep the same names and signatures so forms and
// components did not change; callAction() replays revalidatePath /
// redirect / errors here.
import { callAction } from "@/lib/api.server";

export async function issueCertificatesBulk(formData: FormData): Promise<void> {
  return callAction<void>("certificates", "issueCertificatesBulk", [formData]);
}

export async function resendCertificateEmail(formData: FormData): Promise<void> {
  return callAction<void>("certificates", "resendCertificateEmail", [formData]);
}

export async function updateCertificate(formData: FormData): Promise<void> {
  return callAction<void>("certificates", "updateCertificate", [formData]);
}
