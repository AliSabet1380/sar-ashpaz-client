"use client";

import { RegisterForm, useRegister } from "@/features/auth/register";

const RegisterPage = () => {
  const { mutate: registerMutation, isPending: isRegisterPending } =
    useRegister();

  return (
    <div className="w-full md:w-2/3 mx-auto">
      <RegisterForm
        onSubmit={(data) =>
          registerMutation({
            username: data.username,
            password: data.password,
            passwordConfirmation: data.passwordConfirmation,
          })
        }
        disabled={isRegisterPending}
        defaultValues={{
          username: "",
          password: "",
          passwordConfirmation: "",
        }}
      />
    </div>
  );
};

export default RegisterPage;
