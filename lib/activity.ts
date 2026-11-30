// lib/activity.ts
// Pure UI helper for formatting audit-trail action labels.
// yWriting to the audit trail now lives exclusively in unicomteam-server.

export type ActivityEntity =
  | "Enrollment"
  | "Payment"
  | "Certificate"
  | "Project"
  | "User"
  | "Organization"
  | "Invoice"
  | "ContactMessage"
  | "Setting"
  | "Auth";

/** Human-readable label for an action string like "payment.status_changed". */
export function describeAction(action: string): string {
  const [subject, verb] = action.split(".");
  if (!verb) return action;
  const readable = verb.replace(/_/g, " ");
  return `${subject.charAt(0).toUpperCase()}${subject.slice(1)} ${readable}`;
}
