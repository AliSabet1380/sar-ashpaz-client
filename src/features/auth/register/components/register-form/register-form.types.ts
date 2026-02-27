import type { RegisterFormSchemaType } from "@/features/auth/register/components/register-form/schema/register-form.schema";

export interface RegisterFormProps {
  className?: string;
  onSubmit: (data: RegisterFormSchemaType) => void;
  disabled?: boolean;
  defaultValues?: Partial<RegisterFormSchemaType>;
}
