import { Redirect } from "expo-router";

/**
 * Any unmatched route (e.g. devstore:/// with empty path) redirects to Home.
 */
export default function NotFound() {
  return <Redirect href="/(tabs)" />;
}
