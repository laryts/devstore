import { View, Text, StyleSheet } from "react-native";
import { colors, spacing, radius, typography, elevation } from "@/shared/theme";
import { Button } from "./Button";

export type EmptyStateProps = {
  /** Icon element (e.g. Ionicons). Shown in a soft container. */
  icon: React.ReactNode;
  title: string;
  description: string;
  primaryAction: { label: string; onPress: () => void };
};

/** Full-screen empty state: icon, title, description, single CTA. */
export function EmptyState({
  icon,
  title,
  description,
  primaryAction,
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        {icon}
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      <Button
        label={primaryAction.label}
        onPress={primaryAction.onPress}
        style={styles.button}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.xl,
  },
  iconWrap: {
    width: 80,
    height: 80,
    borderRadius: radius.lg,
    backgroundColor: colors.accentSubtle,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xl,
    ...elevation.xs,
  },
  title: {
    ...typography.title,
    color: colors.text.primary,
    marginBottom: spacing.sm,
    textAlign: "center",
  },
  description: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: "center",
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.base,
  },
  button: {
    minWidth: 200,
  },
});
