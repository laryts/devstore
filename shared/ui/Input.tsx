import {
  TextInput,
  View,
  Text,
  StyleSheet,
  type TextInputProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { colors, spacing, radius, typography } from "@/shared/theme";

export type InputProps = TextInputProps & {
  label?: string;
  error?: string;
  style?: StyleProp<ViewStyle>;
};

/** Min height 48pt for touch target. Presentation-only. */
export function Input({ label, error, style, ...rest }: InputProps) {
  return (
    <View style={[styles.wrapper, style]}>
      {label != null && (
        <Text style={styles.label} accessibilityRole="text">
          {label}
        </Text>
      )}
      <TextInput
        style={[styles.input, error != null && styles.inputError]}
        placeholderTextColor={colors.text.muted}
        {...rest}
      />
      {error != null && (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.base,
  },
  label: {
    ...typography.bodyBold,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.base,
    ...typography.body,
    color: colors.text.primary,
  },
  inputError: {
    borderColor: colors.error,
  },
  error: {
    ...typography.caption,
    color: colors.error,
    marginTop: spacing.xs,
  },
});
