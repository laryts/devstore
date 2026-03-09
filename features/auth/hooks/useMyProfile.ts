import { useQuery } from "@tanstack/react-query";
import { graphqlFetcher } from "@/core/graphql/fetcher";
import { useAuthStore } from "@/features/auth/store/auth-store";
import {
  MY_PROFILE_QUERY,
  type MyProfileResponse,
} from "@/features/auth/services/authQueries";

const MY_PROFILE_QUERY_KEY = ["myProfile"] as const;

export function useMyProfile() {
  const accessToken = useAuthStore((s) => s.accessToken);

  return useQuery({
    queryKey: MY_PROFILE_QUERY_KEY,
    queryFn: () => graphqlFetcher<MyProfileResponse>(MY_PROFILE_QUERY),
    enabled: !!accessToken,
  });
}
