import { AppGraphQLError } from "@/core/graphql/fetcher";

const MAX_DISPLAY_LENGTH = 80;
const TECHNICAL_INDICATORS = ['"response"', '"data":null'];

/**
 * Returns a short, user-safe error message. Never exposes raw JSON or long server responses.
 * Use for Toasts, ErrorState, and any user-facing error text.
 */
export function getErrorMessageForUser(error: unknown, fallback: string): string {
  if (error instanceof AppGraphQLError) {
    return error.message;
  }
  const raw = error instanceof Error ? error.message : String(error);
  if (raw.length > MAX_DISPLAY_LENGTH || TECHNICAL_INDICATORS.some((s) => raw.includes(s))) {
    return fallback;
  }
  return raw;
}
