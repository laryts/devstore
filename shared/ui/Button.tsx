import { Pressable, Text, ActivityIndicator, type StyleProp, type ViewStyle } from "react-native";
import {
  variantStyles,
  getSizeConfig,
  styles as sharedStyles,
  type ButtonVariant,
  type ButtonSize,
} from "./Button.styles";

export type ButtonProps = {
  /** Required — also used as accessibilityLabel */
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  isDisabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  /** flex: 1 on container */
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Primary action trigger. Presentation-only; no business logic. */
export function Button({
  label,
  onPress,
  variant = "primary",
  size = "md",
  isLoading = false,
  isDisabled = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  style,
}: ButtonProps) {
  const sizeCfg = getSizeConfig(size);
  const variantStyle = variantStyles[variant];
  const hitSlop = size === "sm" ? { top: 4, bottom: 4, left: 4, right: 4 } : undefined;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled || isLoading}
      hitSlop={hitSlop}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isDisabled, busy: isLoading }}
      style={({ pressed }) => [
        sharedStyles.base,
        variantStyle.container,
        {
          height: sizeCfg.height,
          paddingHorizontal: sizeCfg.paddingHorizontal,
        },
        fullWidth && sharedStyles.fullWidth,
        pressed && sharedStyles.pressed,
        (isDisabled || isLoading) && sharedStyles.disabled,
        style,
      ]}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color={variantStyle.label.color} />
      ) : (
        <>
          {leftIcon != null && <>{leftIcon}</>}
          <Text style={[sizeCfg.labelStyle, variantStyle.label]}>{label}</Text>
          {rightIcon != null && <>{rightIcon}</>}
        </>
      )}
    </Pressable>
  );
}
