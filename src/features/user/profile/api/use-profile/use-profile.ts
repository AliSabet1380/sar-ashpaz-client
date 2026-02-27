import { useQuery } from "@tanstack/react-query";

import { api } from "@/lib/api-request";

import { API_URL } from "@/constants";

import type { ProfileResponse } from "@/features/user/profile/api/use-profile/use-profile.types";

export const useProfile = () => {
  return useQuery<ProfileResponse, Error>({
    queryKey: ["profile"],
    queryFn: async () => api.get<ProfileResponse>(`${API_URL}/users/profile`),
  });
};
