import { View, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radius, typography } from "@/shared/theme";

export type SearchBarProps = {
  placeholder?: string;
  editable?: boolean;
  /** Controlled value. When provided with onChangeText, the input is controlled. */
  value?: string;
  /** Called when the user types. Use with value for controlled mode. */
  onChangeText?: (text: string) => void;
};

/** Search bar. Supports controlled mode via value + onChangeText. */
export function SearchBar({
  placeholder = "Search products...",
  editable = true,
  value = "",
  onChangeText,
}: SearchBarProps) {
  return (
    <View style={styles.wrapper}>
      <Ionicons name="search" size={20} color={colors.text.muted} style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={colors.text.muted}
        editable={editable}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.accentSubtle,
    borderRadius: radius.md,
    paddingHorizontal: spacing.base,
    minHeight: 48,
  },
  icon: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.text.primary,
    paddingVertical: spacing.md,
  },
});
