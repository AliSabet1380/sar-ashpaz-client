import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";

import { api } from "@/lib/api-request";

import { API_URL } from "@/constants";

import type {
  LoginResponse,
  LoginRequest,
} from "@/features/auth/login/api/use-login/use-login.types";

export const useLogin = () => {
  const router = useRouter();

  return useMutation<LoginResponse, Error, LoginRequest>({
    mutationFn: async (data) =>
      api.post<LoginRequest, LoginResponse>(`${API_URL}/auth/login`, data),
    onSuccess: (data) => {
      toast.success(data.message);
      //   router.push("/");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};
