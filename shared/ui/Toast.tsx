import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  colors,
  spacing,
  radius,
  typography,
  elevation,
} from "@/shared/theme";

export type ToastVariant = "default" | "success" | "error" | "warning" | "info";

export type ToastProps = {
  /** Primary bold line (e.g. "Added to cart"). Fallback: message */
  title?: string;
  /** Optional secondary line (e.g. "Classic Cotton Tee was added successfully.") */
  description?: string;
  /** Legacy: used as title when title not provided */
  message?: string;
  variant?: ToastVariant;
  action?: { label: string; onPress: () => void };
  onDismiss?: () => void;
};

const variantStyles: Record<
  ToastVariant,
  { bg: string; border: string; titleColor: string; icon: keyof typeof Ionicons.glyphMap }
> = {
  default: {
    bg: colors.surface,
    border: colors.border,
    titleColor: colors.text.primary,
    icon: "information-circle",
  },
  success: {
    bg: colors.successBg,
    border: colors.success,
    titleColor: colors.success,
    icon: "checkmark-circle",
  },
  error: {
    bg: colors.errorBg,
    border: colors.error,
    titleColor: colors.error,
    icon: "alert-circle",
  },
  warning: {
    bg: colors.warningBg,
    border: colors.warning,
    titleColor: colors.warning,
    icon: "warning",
  },
  info: {
    bg: colors.infoBg,
    border: colors.info,
    titleColor: colors.info,
    icon: "information-circle",
  },
};

/** Single banner/toast: icon, title, optional description, dismiss. */
export function Toast({
  title: titleProp,
  description,
  message,
  variant = "default",
  action,
  onDismiss,
}: ToastProps) {
  const title = titleProp ?? message ?? "";
  const style = variantStyles[variant];

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: style.bg, borderColor: style.border, borderWidth: 1 },
        elevation.sm,
      ]}
    >
      <View style={styles.iconWrap}>
        <Ionicons name={style.icon} size={22} color={style.titleColor} />
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: style.titleColor }]} numberOfLines={1}>
          {title}
        </Text>
        {description != null && description !== "" && (
          <Text style={styles.description} numberOfLines={2}>
            {description}
          </Text>
        )}
      </View>
      <View style={styles.actions}>
        {action != null && (
          <Pressable
            onPress={action.onPress}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            accessibilityRole="button"
            accessibilityLabel={action.label}
          >
            <Text style={styles.actionLabel}>{action.label}</Text>
          </Pressable>
        )}
        {onDismiss != null && (
          <Pressable
            onPress={onDismiss}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            accessibilityRole="button"
            accessibilityLabel="Dismiss"
          >
            <Text style={styles.dismiss}>✕</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.base,
    borderRadius: radius.md,
    minHeight: 56,
  },
  iconWrap: {
    marginRight: spacing.sm,
    marginTop: 2,
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    ...typography.bodyBold,
    marginBottom: spacing.xs,
  },
  description: {
    ...typography.body,
    color: colors.text.secondary,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  actionLabel: {
    ...typography.bodyBold,
    color: colors.accent,
  },
  dismiss: {
    ...typography.body,
    color: colors.text.muted,
    paddingLeft: spacing.xs,
  },
});
