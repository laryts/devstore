import { Redirect } from "expo-router";

/**
 * Root path (e.g. devstore:// or devstore:///) redirects to the main tabs (Home).
 */
export default function Index() {
  return <Redirect href="/(tabs)" />;
}
