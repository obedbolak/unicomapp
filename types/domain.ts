// Shared domain types for the Next.js frontend.
// Mirrors the enums and summary shapes returned by unicomteam-server so the
// frontend does not need @prisma/client at build or runtime.

export type UserRole = "ADMIN" | "STAFF" | "PARTNER";

export type Department =
  | "ENGINEERING"
  | "DESIGN"
  | "GROWTH"
  | "OPERATIONS";

export type ClientStatus = "LEAD" | "ACTIVE" | "PAST";

export type ProjectCategory =
  | "SOFTWARE_DEVELOPMENT"
  | "MOBILE_WEB_APP"
  | "DIGITAL_MARKETING"
  | "SOCIAL_MEDIA"
  | "BUSINESS_STRATEGY";

export type ProjectStatus =
  | "PLANNING"
  | "IN_PROGRESS"
  | "REVIEW"
  | "DELIVERED"
  | "MAINTENANCE"
  | "ON_HOLD"
  | "CANCELLED";

export type TaskStatus = "TODO" | "IN_PROGRESS" | "BLOCKED" | "DONE";

export type Priority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export type EnrollmentType = "TRAINING" | "INTERNSHIP";

export type EnrollmentStatus =
  | "NEW"
  | "CONTACTED"
  | "INTERVIEW"
  | "ACCEPTED"
  | "PAID"
  | "ENROLLED"
  | "ACTIVE"
  | "COMPLETED"
  | "REJECTED"
  | "WITHDRAWN";

export type CertificateType = "INTERNSHIP" | "TRAINING" | "CRASH_COURSE";

export type CertificateStatus = "VALID" | "REVOKED";

export type DocumentType = "QUOTE" | "INVOICE";

export type InvoiceStatus =
  | "DRAFT"
  | "SENT"
  | "PARTIAL"
  | "PAID"
  | "OVERDUE"
  | "VOID";

export type InstallmentStatus = "PENDING" | "DUE" | "PAID" | "WAIVED";

export type PaymentMethod =
  | "MOMO"
  | "ORANGE_MONEY"
  | "BANK_TRANSFER"
  | "CASH"
  | "CARD"
  | "OTHER";

export type PaymentStatus = "PENDING" | "CONFIRMED" | "FAILED" | "REFUNDED";

export type PaymentKind =
  | "REGISTRATION_FEE"
  | "TUITION"
  | "INSTALLMENT"
  | "PROJECT_PAYMENT"
  | "OTHER";

export type LeadStatus = "NEW" | "READ" | "REPLIED" | "ARCHIVED";

export type EarningSource =
  | "PROJECT_SHARE"
  | "PROJECT_FEE"
  | "MONTHLY"
  | "BONUS"
  | "ADJUSTMENT";

export type EarningStatus = "PENDING" | "CREDITED" | "CANCELLED";

export type PayoutStatus = "REQUESTED" | "APPROVED" | "PAID" | "REJECTED";

export type Settings = {
  companyName: string;
  companyEmail: string;
  companyPhone: string;
  companyAddress: string;
  companySubname: string;
  companyTagline: string;
  companyWebsite: string;
  companyPhoneCode: string;
  signatoryName: string;
  signatoryRole: string;
  momoNumber: string;
  orangeMoneyNumber: string;
  currency: string;
  invoicePrefix: string;
  quotePrefix: string;
  certificatePrefix: string;
  registrationFee: string;
  authorizedShares: string;
  companyValuation: string;
};

export type Wallet = {
  earned: number;
  paidOut: number;
  inFlight: number;
  available: number;
};

export type Holding = {
  shares: number;
  pctOfIssued: number;
  value: number;
  dividendsReceived: number;
  issued: number;
  currency: string;
};

export type CapTableRow = {
  userId: string | null;
  organizationId: string | null;
  holderId: string;
  holderType: "USER" | "ORGANIZATION";
  name: string;
  email: string;
  image: string | null;
  shares: number;
  pctOfIssued: number;
  value: number;
};

export type CapTable = {
  rows: CapTableRow[];
  issued: number;
  authorized: number;
  unallocated: number;
  valuation: number;
};

export type EnrollmentCert = {
  id: string;
  label: string;
  name: string;
  email: string;
  studentId: string | null;
  type: "INTERNSHIP" | "TRAINING";
  program: string;
  department: string | null;
  periodStart: string | null;
  periodEnd: string | null;
};
