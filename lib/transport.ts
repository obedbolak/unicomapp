// Reads JSON from unicomteam-server and turns {"$date": iso} back into Dates
// (the server's lib/transport.ts writes them that way), so pages that call
// `.toLocaleDateString()` etc. keep working after moving their queries to the API.
// Prisma Decimals arrive as strings; read them with Number(...) / String(...).

export function decode<T = unknown>(text: string): T {
  return JSON.parse(text, (_key, value) => {
    if (
      value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      typeof value.$date === "string" &&
      Object.keys(value).length === 1
    ) {
      return new Date(value.$date);
    }
    return value;
  }) as T;
}
