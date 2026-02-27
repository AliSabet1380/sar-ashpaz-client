import "server-only";

import { API_URL } from "@/constants";

export const validate = async (
  token: string | undefined | null,
): Promise<boolean> => {
  try {
    const response = await fetch(`${API_URL}/users/profile`, {
      credentials: "include",
      headers: {
        Cookie: `x-auth-token=${token}`,
      },
    });
    const data = await response.json();
    return data.status === "success";
  } catch {
    return false;
  }
};
