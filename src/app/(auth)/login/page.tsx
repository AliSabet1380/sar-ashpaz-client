"use client";

import { LoginForm } from "@/features/auth/login/components/login-form";
import { useLogin } from "@/features/auth/login/api/use-login/use-login";

const LoginPage = () => {
  const { mutate: loginMutation, isPending: isLoginPending } = useLogin();

  return (
    <div className="w-full md:w-2/3 mx-auto">
      <LoginForm
        onSubmit={loginMutation}
        disabled={isLoginPending}
        defaultValues={{
          username: "",
          password: "",
        }}
      />
    </div>
  );
};

export default LoginPage;
