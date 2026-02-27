export interface LoginResponse {
  status: "success" | "error";
  message: string;
  data: null;
}

export interface LoginRequest {
  username: string;
  password: string;
}
