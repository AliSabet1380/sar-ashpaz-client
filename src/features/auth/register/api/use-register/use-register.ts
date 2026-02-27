import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";

import { api } from "@/lib/api-request";

import { API_URL } from "@/constants";

import type {
  RegisterResponse,
  RegisterRequest,
} from "@/features/auth/register/api/use-register/use-register.types";

export const useRegister = () => {
  const router = useRouter();

  return useMutation<RegisterResponse, Error, RegisterRequest>({
    mutationFn: async (data) =>
      api.post<RegisterRequest, RegisterResponse>(
        `${API_URL}/auth/register`,
        data,
      ),
    onSuccess: (data) => {
      toast.success(data.message);
      router.push("/login");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};
