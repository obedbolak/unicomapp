"use server";

// The logic for these actions now runs on unicomteam-server
// (src/actions/wallet.ts, POST /api/actions/wallet/<name>).
// These wrappers keep the same names and signatures so forms and
// components did not change; callAction() replays revalidatePath /
// redirect / errors here.
import { callAction } from "@/lib/api.server";

export async function assignToProject(formData: FormData): Promise<void> {
  return callAction<void>("wallet", "assignToProject", [formData]);
}

export async function removeAssignment(formData: FormData): Promise<void> {
  return callAction<void>("wallet", "removeAssignment", [formData]);
}

export async function submitClaim(formData: FormData): Promise<void> {
  return callAction<void>("wallet", "submitClaim", [formData]);
}

export async function withdrawClaim(formData: FormData): Promise<void> {
  return callAction<void>("wallet", "withdrawClaim", [formData]);
}

export async function decideClaim(formData: FormData): Promise<void> {
  return callAction<void>("wallet", "decideClaim", [formData]);
}

export async function requestPayout(formData: FormData): Promise<void> {
  return callAction<void>("wallet", "requestPayout", [formData]);
}

export async function cancelPayoutRequest(formData: FormData): Promise<void> {
  return callAction<void>("wallet", "cancelPayoutRequest", [formData]);
}

export async function decidePayout(formData: FormData): Promise<void> {
  return callAction<void>("wallet", "decidePayout", [formData]);
}

export async function setHolding(formData: FormData): Promise<void> {
  return callAction<void>("wallet", "setHolding", [formData]);
}

export async function removeShares(formData: FormData): Promise<void> {
  return callAction<void>("wallet", "removeShares", [formData]);
}

export async function payDividend(formData: FormData): Promise<void> {
  return callAction<void>("wallet", "payDividend", [formData]);
}

export async function addEarning(formData: FormData): Promise<void> {
  return callAction<void>("wallet", "addEarning", [formData]);
}
