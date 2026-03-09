import { GraphQLClient } from "graphql-request";
import { GRAPHQL_ENDPOINT } from "@/core/config/env";

/** Single GraphQL client instance. No React; used by fetcher and hooks. */
export const graphqlClient = new GraphQLClient(GRAPHQL_ENDPOINT, {
  headers: {
    "Content-Type": "application/json",
  },
});

/** Set or clear the Authorization header. Call after login/logout and on rehydration. */
export function setAuthHeader(token: string | null): void {
  graphqlClient.setHeader("Authorization", token ? `Bearer ${token}` : "");
}
