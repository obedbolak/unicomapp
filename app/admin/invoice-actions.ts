"use server";

// The logic for these actions now runs on unicomteam-server
// (src/actions/invoices.ts, POST /api/actions/invoices/<name>).
// These wrappers keep the same names and signatures so forms and
// components did not change; callAction() replays revalidatePath /
// redirect / errors here.
import { callAction } from "@/lib/api.server";

export async function createInvoice(formData: FormData): Promise<void> {
  return callAction<void>("invoices", "createInvoice", [formData]);
}

export async function updateInvoiceStatus(formData: FormData): Promise<void> {
  return callAction<void>("invoices", "updateInvoiceStatus", [formData]);
}

export async function updateInvoiceMeta(formData: FormData): Promise<void> {
  return callAction<void>("invoices", "updateInvoiceMeta", [formData]);
}

export async function addInvoiceItem(formData: FormData): Promise<void> {
  return callAction<void>("invoices", "addInvoiceItem", [formData]);
}

export async function deleteInvoiceItem(formData: FormData): Promise<void> {
  return callAction<void>("invoices", "deleteInvoiceItem", [formData]);
}

export async function updateInvoiceDocument(formData: FormData): Promise<void> {
  return callAction<void>("invoices", "updateInvoiceDocument", [formData]);
}

export async function addInvoiceSection(formData: FormData): Promise<void> {
  return callAction<void>("invoices", "addInvoiceSection", [formData]);
}

export async function deleteInvoiceSection(formData: FormData): Promise<void> {
  return callAction<void>("invoices", "deleteInvoiceSection", [formData]);
}

export async function addInvoiceInstallment(formData: FormData): Promise<void> {
  return callAction<void>("invoices", "addInvoiceInstallment", [formData]);
}

export async function updateInstallmentStatus(formData: FormData): Promise<void> {
  return callAction<void>("invoices", "updateInstallmentStatus", [formData]);
}

export async function deleteInvoiceInstallment(formData: FormData): Promise<void> {
  return callAction<void>("invoices", "deleteInvoiceInstallment", [formData]);
}
