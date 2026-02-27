export interface RegisterResponse {
  status: "success" | "error";
  message: string;
  data: null;
}

export interface RegisterRequest {
  username: string;
  password: string;
  passwordConfirmation: string;
}
