import { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRegister } from "@/features/auth/hooks/useRegister";
import { useIsAvailableEmail } from "@/features/auth/hooks/useIsAvailableEmail";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";
import { IconButton } from "@/shared/ui/IconButton";
import { useToast } from "@/shared/ui/ToastProvider";
import { getErrorMessageForUser } from "@/shared/utils/getErrorMessageForUser";
import { colors, spacing, typography } from "@/shared/theme";

const EMAIL_DEBOUNCE_MS = 400;

export default function Register() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const toast = useToast();
  const register = useRegister();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [debouncedEmail, setDebouncedEmail] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setDebouncedEmail(email.trim()), EMAIL_DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [email]);

  const { data: isAvailableData } = useIsAvailableEmail(debouncedEmail);
  const isEmailAvailable =
    debouncedEmail.length === 0
      ? undefined
      : isAvailableData?.isAvailable ?? undefined;
  const showEmailTaken = debouncedEmail.length > 0 && isEmailAvailable === false;

  const handleRegister = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      toast.show({ message: "Email and password are required", variant: "error" });
      return;
    }
    register.mutate(
      { name: trimmedName, email: trimmedEmail, password },
      {
        onSuccess: () => {
          router.replace("/(tabs)");
        },
        onError: (error) => {
          const message = getErrorMessageForUser(error, "Sign up failed. Please try again.");
          toast.show({ message, variant: "error" });
        },
      },
    );
  };

  const goToIndex = () => router.replace("/(tabs)");

  return (
    <KeyboardAvoidingView
      style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
        <IconButton
          icon={<Ionicons name="close" size={24} color={colors.text.primary} />}
          onPress={goToIndex}
          accessibilityLabel="Fechar"
          variant="secondary"
        />
      </View>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <Text style={styles.title}>Create account</Text>
          <Text style={styles.subtitle}>Sign up with your details</Text>
          <Input
            label="Name"
            placeholder="Your name"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            autoComplete="name"
          />
          <Input
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            error={showEmailTaken ? "Email already registered" : undefined}
          />
          <Input
            label="Password"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete="password-new"
          />
          <Button
            label="Sign up"
            onPress={handleRegister}
            fullWidth
            style={styles.button}
            isLoading={register.isPending}
            isDisabled={register.isPending}
          />
          <Pressable
            onPress={() => router.back()}
            style={styles.linkWrap}
            accessibilityRole="link"
            accessibilityLabel="Go to login"
          >
            <Text style={styles.link}>Already have an account? Log in</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: spacing.base,
    paddingTop: spacing.sm,
    zIndex: 1,
  },
  content: {
    paddingHorizontal: spacing.xl,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: spacing.xl,
  },
  title: {
    ...typography.heading,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    color: colors.text.muted,
    marginBottom: spacing.xl,
  },
  button: {
    marginTop: spacing.md,
  },
  linkWrap: {
    marginTop: spacing.lg,
    alignItems: "center",
  },
  link: {
    ...typography.body,
    color: colors.info,
  },
});
