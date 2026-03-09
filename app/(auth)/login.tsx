import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useLogin } from "@/features/auth/hooks/useLogin";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";
import { IconButton } from "@/shared/ui/IconButton";
import { useToast } from "@/shared/ui/ToastProvider";
import { getErrorMessageForUser } from "@/shared/utils/getErrorMessageForUser";
import { colors, spacing, typography } from "@/shared/theme";

export default function Login() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ redirect?: string }>();
  const toast = useToast();
  const login = useLogin();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      toast.show({ message: "Email and password are required", variant: "error" });
      return;
    }
    login.mutate(
      { email: trimmedEmail, password },
      {
        onSuccess: () => {
          const redirect = params.redirect;
          if (redirect === "cart") {
            router.replace("/(tabs)/cart");
          } else {
            router.back();
          }
        },
        onError: (error) => {
          const message = getErrorMessageForUser(error, "Invalid email or password");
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
      keyboardVerticalOffset={0}
    >
      <View style={styles.header}>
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
          <Text style={styles.title}>Login</Text>
          <Text style={styles.subtitle}>Enter your credentials to continue</Text>
          <Input
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          <Input
            label="Password"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete="password"
          />
          <Button
            label="Entrar"
            onPress={handleLogin}
            fullWidth
            style={styles.button}
            isLoading={login.isPending}
            isDisabled={login.isPending}
          />
          <Pressable
            onPress={() => router.push("/(auth)/register")}
            style={styles.linkWrap}
            accessibilityRole="link"
            accessibilityLabel="Create account"
          >
            <Text style={styles.link}>Don't have an account? Sign up</Text>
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
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: spacing.xl,
  },
  content: {
    paddingHorizontal: spacing.xl,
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
