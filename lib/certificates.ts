// lib/certificates.ts
// UI types and date formatting for public certificate verification.
// Database lookups and rate-limiting live on unicomteam-server (/api/verify/certificate/[certNo]).

export type CertificateType = "internship" | "training" | "crash-course";
export type CertificateStatus = "valid" | "revoked";

export interface Certificate {
  certNo: string;
  name: string;
  type: CertificateType;
  program: string;
  department: string;
  periodStart: string;
  periodEnd: string;
  dateIssued: string;
  status: CertificateStatus;
  supervisor: string;
  supervisorTitle: string;
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
