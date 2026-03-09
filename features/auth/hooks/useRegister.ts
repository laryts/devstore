import { useMutation } from "@tanstack/react-query";
import { graphqlFetcher } from "@/core/graphql/fetcher";
import { setAuthHeader } from "@/core/graphql/client";
import { useAuthStore } from "@/features/auth/store/auth-store";
import type { AuthUser } from "@/features/auth/store/auth-store";
import {
  ADD_USER_MUTATION,
  type AddUserResponse,
  type AddUserVariables,
} from "@/features/auth/services/userQueries";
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

export type RegisterVariables = {
  name: string;
  email: string;
  password: string;
};

export function useRegister() {
  const setSession = useAuthStore((s) => s.setSession);

  return useMutation({
    mutationKey: ["register"],
    mutationFn: async (variables: RegisterVariables) => {
      const addUserResult = await graphqlFetcher<AddUserResponse, AddUserVariables>(
        ADD_USER_MUTATION,
        {
          name: variables.name,
          email: variables.email,
          password: variables.password,
        },
      );
      const loginResult = await graphqlFetcher<LoginResponse>(LOGIN_MUTATION, {
        email: variables.email,
        password: variables.password,
      });
      const accessToken = loginResult.login.access_token;
      const refreshToken = loginResult.login.refresh_token;
      setAuthHeader(accessToken);
      const profileData = await graphqlFetcher<MyProfileResponse>(MY_PROFILE_QUERY);
      const user = mapProfileToUser(profileData.myProfile);
      setSession({ accessToken, refreshToken, user });
      return { addUser: addUserResult.addUser, user };
    },
  });
}
