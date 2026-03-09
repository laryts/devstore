import { Platform, type ViewStyle, type TextStyle } from "react-native";

/**
 * DevStore Design System — single source of truth for all visual decisions.
 * Never hardcode values in components; always reference a token.
 */

export const colors = {
  background: "#F5F5F2",
  surface: "#FFFFFF",
  surfaceRaised: "#FFFFFF",
  border: "#E0E0D8",
  borderStrong: "#C8C8C0",
  text: {
    primary: "#141412",
    secondary: "#3C3C36",
    muted: "#7A7A6E",
    inverse: "#FFFFFF",
  },
  accent: "#141412",
  accentSubtle: "#EEEEEA",
  success: "#1A7F4B",
  successBg: "#ECFBF3",
  warning: "#9A5A00",
  warningBg: "#FFF8EC",
  error: "#C0281A",
  errorBg: "#FFF1EF",
  info: "#1B4DFF",
  infoBg: "#EEF2FF",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  "2xl": 32,
  "3xl": 40,
  "4xl": 48,
  "5xl": 64,
} as const;

export const radius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
} as const;

export const elevation = {
  none: {} as ViewStyle,
  xs: {
    shadowColor: "#141412",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 1,
  } as ViewStyle,
  sm: {
    shadowColor: "#141412",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  } as ViewStyle,
  md: {
    shadowColor: "#141412",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  } as ViewStyle,
  lg: {
    shadowColor: "#141412",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 12,
  } as ViewStyle,
} as const;

export const typography = {
  caption: {
    fontSize: 11,
    fontWeight: "500" as const,
    lineHeight: 16,
  },
  body: {
    fontSize: 14,
    fontWeight: "400" as const,
    lineHeight: 22,
  },
  bodyBold: {
    fontSize: 14,
    fontWeight: "600" as const,
    lineHeight: 22,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "500" as const,
    lineHeight: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: "700" as const,
    lineHeight: 24,
  },
  heading: {
    fontSize: 22,
    fontWeight: "700" as const,
    lineHeight: 28,
  },
  display: {
    fontSize: 28,
    fontWeight: "700" as const,
    lineHeight: 32,
    letterSpacing: -0.5,
  },
  mono: {
    fontSize: 13,
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
    lineHeight: 20,
  },
} as const satisfies Record<string, TextStyle>;

/** Minimum touch target (Apple HIG). Use hitSlop when visual size is smaller. */
export const TOUCH_MIN_PT = 44;
