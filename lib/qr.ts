// lib/qr.ts
//
// Verification URL builders used by public pages. QR matrix rendering for PDFs
// lives in unicomteam-server (src/lib/qr.ts).

/** "unicomteam.com" or "https://unicomteam.com/" → "https://unicomteam.com" */
function origin(website: string): string {
  const host = website.trim().replace(/^https?:\/\//, "").replace(/\/+$/, "");
  return `https://${host}`;
}

/** Opens the quote/invoice check with the number and code already filled in. */
export function documentVerifyLink(website: string, number: string, code: string): string {
  const q = new URLSearchParams({ no: number, code });
  return `${origin(website)}/verify/document?${q.toString()}`;
}

/** Opens the certificate check for one certificate number. */
export function certificateVerifyLink(website: string, certNo: string): string {
  return `${origin(website)}/verify/${encodeURIComponent(certNo)}`;
}
