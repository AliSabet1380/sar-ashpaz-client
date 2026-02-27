import { User } from "@/types";

export interface ProfileResponse {
  status: "success" | "error";
  message: string;
  data: Pick<User, "id" | "username" | "avatar" | "role">;
}
