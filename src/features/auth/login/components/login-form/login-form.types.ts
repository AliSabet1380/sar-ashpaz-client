import type { LoginFormSchemaType } from "@/features/auth/login/components/login-form/schema/login-from.schema";

export interface LoginFormProps {
  className?: string;
  onSubmit: (data: LoginFormSchemaType) => void;
  disabled?: boolean;
  defaultValues?: LoginFormSchemaType;
}
