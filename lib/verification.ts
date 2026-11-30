// lib/verification.ts
// Pure formatting helpers and types for public document verification.
// Database verification and audit logging run on unicomteam-server (/api/verify/document).

const LENGTH = 8;

/** "7K2M9QXA" → "7K2M-9QXA". Grouped for reading aloud and typing. */
export function formatCode(code: string): string {
  return code.length === LENGTH ? `${code.slice(0, 4)}-${code.slice(4)}` : code;
}

/** Accepts "7k2m-9qxa", " 7K2M 9QXA " and anything between. */
export function normalizeCode(input: string): string {
  return input.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
}

export function normalizeNumber(input: string): string {
  return input.trim().toUpperCase();
}

export type VerificationResult =
  | { ok: true; document: VerifiedDocument }
  | { ok: false; reason: "not-found" };

export type VerifiedDocument = {
  number: string;
  docType: "QUOTE" | "INVOICE";
  typeLabel: string;
  subject: string | null;
  clientName: string | null;
  issueDate: string;
  validUntil: string | null;
  expired: boolean;
  status: string;
  statusLabel: string;
  statusNote: string;
  issuer: string;
};
