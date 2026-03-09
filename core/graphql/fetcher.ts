import type { RequestDocument, RequestOptions, Variables } from "graphql-request";
import { ClientError } from "graphql-request";
import { graphqlClient } from "@/core/graphql/client";
import { logError } from "@/shared/services/LoggerService";

/** Thrown when the GraphQL request fails (network, 4xx/5xx, or GraphQL errors). */
export class AppGraphQLError extends Error {
  constructor(
    message: string,
    public readonly statusCode?: number,
    public readonly graphqlErrors?: ReadonlyArray<{ message: string }>,
  ) {
    super(message);
    this.name = "AppGraphQLError";
  }
}

function is5xx(status: number): boolean {
  return status >= 500 && status < 600;
}

/** Returns a short, user-facing message. Never exposes raw JSON or server internals. */
function getUserFacingMessage(
  clientError: ClientError,
  status: number,
  graphqlErrors: ReadonlyArray<{ message: string }>,
): string {
  if (status === 401) {
    return "Your session has expired or is invalid. Please log in again.";
  }
  if (status === 403) {
    return "You don't have permission to perform this action.";
  }
  const firstGraphql = graphqlErrors[0]?.message?.trim();
  if (firstGraphql && firstGraphql.length < 120 && !firstGraphql.includes('"response"')) {
    return firstGraphql;
  }
  const raw = clientError.message;
  if (raw.length > 100 || raw.includes('"response"') || raw.includes('"data":null')) {
    return "Something went wrong. Please try again.";
  }
  return raw;
}

/**
 * Executes a GraphQL request. On GraphQL errors or HTTP 5xx, logs via LoggerService and throws AppGraphQLError
 * with a user-facing message (never raw JSON). Use as queryFn in React Query.
 */
export async function graphqlFetcher<T, V extends Variables = Variables>(
  document: RequestDocument,
  variables?: V,
): Promise<T> {
  try {
    return await graphqlClient.request<T, V>({ document, variables } as unknown as RequestOptions<V, T>);
  } catch (error) {
    if (error instanceof ClientError) {
      const status = error.response?.status ?? 0;
      const graphqlErrors = error.response?.errors?.map((e) => ({ message: e.message })) ?? [];
      if (is5xx(status)) {
        logError(error, { type: "api", status, graphqlErrors });
      }
      if (status === 401 || status === 403) {
        logError(error, { type: "api", status });
      }
      const message = getUserFacingMessage(error, status, graphqlErrors);
      throw new AppGraphQLError(
        message,
        status,
        graphqlErrors.length > 0 ? graphqlErrors : undefined,
      );
    }
    if (error instanceof Error) {
      logError(error, { type: "api" });
      const safe = error.message.length > 100 || error.message.includes('"response"')
        ? "Something went wrong. Please try again."
        : error.message;
      throw new AppGraphQLError(safe);
    }
    logError(error, { type: "api" });
    throw new AppGraphQLError("Something went wrong. Please try again.");
  }
}
