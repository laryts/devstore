import { useMutation } from "@tanstack/react-query";
import { graphqlFetcher } from "@/core/graphql/fetcher";
import { setAuthHeader } from "@/core/graphql/client";
import { useAuthStore } from "@/features/auth/store/auth-store";
import type { AuthUser } from "@/features/auth/store/auth-store";
import {
  LOGIN_MUTATION,
  MY_PROFILE_QUERY,
  type LoginResponse,
  type MyProfileResponse,
} from "@/features/auth/services/authQueries";

function mapProfileToUser(profile: MyProfileResponse["myProfile"]): AuthUser {
  return {
    id: String(profile.id),
    email: profile.email ?? "",
    name: profile.name ?? undefined,
    avatar: profile.avatar ?? undefined,
  };
}

export function useLogin() {
  const setSession = useAuthStore((s) => s.setSession);

  return useMutation({
    mutationKey: ["login"],
    mutationFn: (variables: { email: string; password: string }) =>
      graphqlFetcher<LoginResponse>(LOGIN_MUTATION, variables),
    onSuccess: async (data) => {
      const accessToken = data.login.access_token;
      const refreshToken = data.login.refresh_token;
      setAuthHeader(accessToken);
      try {
        const profileData = await graphqlFetcher<MyProfileResponse>(MY_PROFILE_QUERY);
        const user = mapProfileToUser(profileData.myProfile);
        setSession({ accessToken, refreshToken, user });
      } catch {
        setSession({
          accessToken,
          refreshToken,
          user: { id: "", email: "", name: undefined },
        });
      }
    },
  });
}
