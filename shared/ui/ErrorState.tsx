import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radius, typography } from "@/shared/theme";
import { Button } from "./Button";

export type ErrorStateProps = {
  variant?: "inline" | "fullscreen";
  /** "network" uses No connection copy and satellite icon when icon not provided */
  kind?: "default" | "network";
  /** Icon shown above title. When kind is set, ignored in favor of kind icon. */
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  errorCode?: string;
  primaryAction?: { label: string; onPress: () => void };
  primaryLeftIcon?: React.ReactNode;
  secondaryAction?: { label: string; onPress: () => void };
  /** @deprecated Use description */
  message?: string;
  /** @deprecated Use primaryAction */
  onRetry?: () => void;
};

const NETWORK_DEFAULTS = {
  title: "No connection",
  description:
    "Check your internet connection and try again. Your cart data is saved locally.",
};

/** Presentation-only error view. Used by ErrorBoundary and API error views. */
export function ErrorState({
  variant = "fullscreen",
  kind = "default",
  icon: iconProp,
  title: titleProp,
  description: descriptionProp,
  errorCode,
  primaryAction,
  primaryLeftIcon,
  secondaryAction,
  message,
  onRetry,
}: ErrorStateProps) {
  const isNetwork = kind === "network";
  const title =
    titleProp ?? (isNetwork ? NETWORK_DEFAULTS.title : "Something went wrong");
  const description =
    descriptionProp ??
    message ??
    (isNetwork
      ? NETWORK_DEFAULTS.description
      : "An unexpected error occurred. Our team has been notified and is working on a fix.");
  const action =
    primaryAction ?? (onRetry ? { label: "Try again", onPress: onRetry } : undefined);

  const icon =
    iconProp ??
    (isNetwork ? (
      <Ionicons name="cloud-offline-outline" size={40} color={colors.text.muted} />
    ) : (
      <Ionicons name="warning" size={36} color={colors.text.inverse} />
    ));

  const content = (
    <>
      <View style={styles.iconWrap}>
        {icon}
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {errorCode != null && (
        <View style={styles.errorCodeWrap}>
          <Text
            style={styles.errorCode}
            accessibilityLabel={`Error: ${errorCode}`}
            selectable
          >
            {errorCode}
          </Text>
        </View>
      )}
      <View style={styles.buttonsContainer}>
      {action != null && (
        <Button
          label={action.label}
          onPress={action.onPress}
          variant="primary"
          size="lg"
          leftIcon={primaryLeftIcon}
          fullWidth
          style={styles.primaryButton}
        />
      )}
      {secondaryAction != null && (
        <Button
          label={secondaryAction.label}
          onPress={secondaryAction.onPress}
          variant="secondary"
          size="lg"
          leftIcon={
            <Ionicons name="arrow-back" size={20} color={colors.text.primary} />
          }
          fullWidth
          style={styles.secondaryButton}
        />
      )}

      </View>
    </>
  );

  if (variant === "inline") {
    return <View style={styles.inline}>{content}</View>;
  }

  return <View style={styles.fullscreen}>{content}</View>;
}

const styles = StyleSheet.create({
  fullscreen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.xl,
    backgroundColor: colors.background,
  },
  inline: {
    padding: spacing.xl,
    alignItems: "center",
  },
  iconWrap: {
    width: 80,
    height: 80,
    borderRadius: radius.full,
    backgroundColor: colors.errorBg,
    borderWidth: 1.5,
    borderColor: colors.error + "66",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.title,
    color: colors.text.primary,
    marginBottom: spacing.sm,
    textAlign: "center",
  },
  description: {
    ...typography.body,
    color: colors.text.secondary,
    textAlign: "center",
    marginBottom: spacing.base,
  },
  errorCodeWrap: {
    width: "100%",
    backgroundColor: colors.accentSubtle,
    borderRadius: radius.sm,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  errorCode: {
    ...typography.mono,
    fontSize: 12,
    color: colors.text.muted,
    textAlign: "left",
  },
  buttonsContainer: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  primaryButton: {
    marginBottom: spacing.sm,
  },
  secondaryButton: {},
});
