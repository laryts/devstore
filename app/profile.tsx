import { useEffect } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "@/features/auth/store/auth-store";
import { useMyProfile } from "@/features/auth/hooks/useMyProfile";
import { Button } from "@/shared/ui/Button";
import { IconButton } from "@/shared/ui/IconButton";
import { AvatarWithInitials } from "@/shared/ui/AvatarWithInitials";
import { colors, spacing, typography } from "@/shared/theme";

function getInitials(user: { name?: string; email: string }): string {
  if (user.name?.trim()) {
    const parts = user.name.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0]![0] + parts[1]![0]).toUpperCase();
    return (parts[0] ?? "?").slice(0, 2).toUpperCase();
  }
  const e = user.email.trim();
  if (!e) return "?";
  const [local] = e.split("@");
  if (local && local.length >= 2) return (local[0]! + local[1]).toUpperCase();
  return (local?.[0] ?? "?").toUpperCase();
}

export default function Profile() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { data: profileData } = useMyProfile();

  useEffect(() => {
    if (!user) {
      router.replace("/(auth)/login");
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  const handleLogout = () => {
    logout();
    router.replace("/(tabs)");
  };

  const displayName = profileData?.myProfile?.name ?? user.name ?? "User";
  const displayEmail = profileData?.myProfile?.email ?? user.email;
  const avatarUri = profileData?.myProfile?.avatar ?? user.avatar;

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.header}>
        <IconButton
          icon={<Ionicons name="chevron-back" size={24} color={colors.text.primary} />}
          onPress={() => router.back()}
          accessibilityLabel="Go back"
          variant="secondary"
        />
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={styles.headerSpacer} />
      </View>
      <View style={styles.content}>
        {avatarUri ? (
          <Image
            source={{ uri: avatarUri }}
            style={[styles.avatarImage, styles.avatar]}
            accessibilityLabel="Profile avatar"
          />
        ) : (
          <AvatarWithInitials
            initials={getInitials({ name: displayName, email: displayEmail })}
            size="large"
            style={styles.avatar}
          />
        )}
        <Text style={styles.name}>{displayName}</Text>
        <Text style={styles.email}>{displayEmail}</Text>
        <Button label="Log out" onPress={handleLogout} variant="secondary" style={styles.logout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    marginBottom: spacing.lg,
  },
  headerTitle: {
    ...typography.heading,
    color: colors.text.primary,
    flex: 1,
    textAlign: "center",
  },
  headerSpacer: {
    width: 44,
  },
  content: {
    paddingHorizontal: spacing.xl,
    alignItems: "center",
  },
  avatar: {
    marginBottom: spacing.lg,
  },
  avatarImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  name: {
    ...typography.heading,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  email: {
    ...typography.body,
    color: colors.text.muted,
    marginBottom: spacing.xl,
  },
  logout: {
    alignSelf: "stretch",
  },
});
