import { type ReactNode } from "react";
import { ErrorBoundary as ReactErrorBoundary } from "react-error-boundary";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { ErrorState } from "@/shared/ui/ErrorState";
import { logError } from "@/shared/services/LoggerService";
import { colors } from "@/shared/theme";

export type ErrorBoundaryProps = {
  children: ReactNode;
};

function Fallback({
  error,
  resetErrorBoundary,
}: {
  error: Error;
  resetErrorBoundary: () => void;
}) {
  const router = useRouter();

  return (
    <ErrorState
      title="Something went wrong"
      description="An unexpected error occurred. Our team has been notified and is working on a fix."
      errorCode={error.message}
      primaryAction={{ label: "Try Again", onPress: resetErrorBoundary }}
      primaryLeftIcon={
        <Ionicons name="refresh" size={20} color={colors.text.inverse} />
      }
      secondaryAction={{
        label: "Go to Home",
        onPress: () => {
          resetErrorBoundary();
          router.replace("/");
        },
      }}
    />
  );
}

export function ErrorBoundary({ children }: ErrorBoundaryProps) {
  return (
    <ReactErrorBoundary
      FallbackComponent={({ error, resetErrorBoundary }) => (
        <Fallback error={error as Error} resetErrorBoundary={resetErrorBoundary} />
      )}
      onError={(error) => {
        logError(error, { type: "boundary" });
      }}
      onReset={() => {
        // Optional: clear any local state on retry
      }}
    >
      {children}
    </ReactErrorBoundary>
  );
}
