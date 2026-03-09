import { View, StyleSheet } from "react-native";
import { colors, spacing, radius } from "@/shared/theme";

export type ProductSkeletonProps = {
  /** Number of skeleton cards (even number for 2-column grid). */
  count?: number;
  /** Show the bottom row with circle + 2 lines (design system spec). */
  showBottomRow?: boolean;
};

/** Loading placeholder for product grids. Two-column layout: image + 3 text lines per card; optional bottom row. */
export function ProductSkeleton({ count = 6, showBottomRow = true }: ProductSkeletonProps) {
  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {Array.from({ length: count }, (_, i) => (
          <View key={i} style={styles.card}>
            <View style={styles.image} />
            <View style={[styles.line, styles.lineLong]} />
            <View style={[styles.line, styles.lineMedium]} />
            <View style={[styles.line, styles.lineShort]} />
          </View>
        ))}
      </View>
      {showBottomRow && (
        <View style={styles.bottomRow}>
          <View style={styles.circle} />
          <View style={styles.bottomText}>
            <View style={[styles.line, styles.lineLong, styles.bottomLine]} />
            <View style={[styles.line, styles.lineShort, styles.bottomLine]} />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.base,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.base,
    marginBottom: spacing.base,
  },
  card: {
    width: "47%",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.base,
    borderWidth: 1,
    borderColor: colors.border,
  },
  image: {
    height: 120,
    backgroundColor: colors.accentSubtle,
    borderRadius: radius.sm,
    marginBottom: spacing.sm,
  },
  line: {
    height: 14,
    backgroundColor: colors.accentSubtle,
    borderRadius: radius.xs,
  },
  lineLong: {
    width: "85%",
    marginBottom: spacing.xs,
  },
  lineMedium: {
    width: "60%",
    marginBottom: spacing.xs,
  },
  lineShort: {
    width: "40%",
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  circle: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.accentSubtle,
  },
  bottomText: {
    flex: 1,
  },
  bottomLine: {
    marginBottom: spacing.xs,
  },
});
