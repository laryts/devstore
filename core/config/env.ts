/**
 * App configuration from environment.
 * EXPO_PUBLIC_* vars are available at build and runtime in Expo.
 */

const EXPO_PUBLIC_GRAPHQL_URL =
  typeof process !== "undefined" && process.env?.EXPO_PUBLIC_GRAPHQL_URL;

/**
 * GraphQL API endpoint.
 * Default: EscuelaJS (compatible with Platzi-style schema).
 * For Platzi Fake Store API (categories, products, etc.):
 * @see https://fakeapi.platzi.com/en/gql/categories/
 * Set EXPO_PUBLIC_GRAPHQL_URL to your GraphQL endpoint if different.
 */
export const GRAPHQL_ENDPOINT =
  EXPO_PUBLIC_GRAPHQL_URL && EXPO_PUBLIC_GRAPHQL_URL.length > 0
    ? EXPO_PUBLIC_GRAPHQL_URL
    : "https://api.escuelajs.co/graphql";
