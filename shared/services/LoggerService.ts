/**
 * Abstraction for logging and sending errors to an external monitoring service.
 * Replace the send implementation with a real SDK (e.g. Sentry) when ready.
 */

export type LogErrorContext = {
  type: "boundary" | "api";
  [key: string]: unknown;
};

function serializeError(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "object" && error !== null && "message" in error) {
    return String((error as { message: unknown }).message);
  }
  return String(error);
}

/**
 * Logs an error and optionally sends it to an external service.
 * - In dev: always console.error.
 * - Simulates sending to external service (stub); replace with real implementation in prod.
 */
export function logError(error: unknown, context?: LogErrorContext): void {
  const message = serializeError(error);
  const payload = {
    message,
    stack: error instanceof Error ? error.stack : undefined,
    context: context ?? {},
    timestamp: new Date().toISOString(),
  };

  if (__DEV__) {
    console.error("[LoggerService]", payload);
  }

  // Simulate sending to external monitoring (e.g. Sentry, PostHog).
  // In production, replace with: fetch(ENDPOINT, { method: 'POST', body: JSON.stringify(payload) })
  sendToExternalService(payload).catch(() => {
    // Silently ignore send failures to avoid secondary errors
  });
}

async function sendToExternalService(payload: Record<string, unknown>): Promise<void> {
  // Stub: simulate network call. Replace with real endpoint when available.
  await new Promise((resolve) => setTimeout(resolve, 0));
  if (__DEV__) {
    console.debug("[LoggerService] Simulated send:", payload);
  }
}
