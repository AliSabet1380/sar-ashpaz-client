import { z } from "zod";

export const LoginFormSchema = z.object({
  username: z
    .string({
      error: "نام کاربری معتبر نیست",
    })
    .min(3, {
      message: "نام کاربری باید حداقل 3 کاراکتر باشد",
    })
    .max(20, {
      message: "نام کاربری باید حداکثر 20 کاراکتر باشد",
    })
    .regex(/^[a-zA-Z0-9]+$/, {
      message: "نام کاربری باید فقط شامل حروف و اعداد باشد",
    }),
  password: z
    .string({
      error: "رمز عبور معتبر نیست",
    })
    .min(6, {
      message: "رمز عبور باید حداقل 6 کاراکتر باشد",
    })
    .max(20, {
      message: "رمز عبور باید حداکثر 20 کاراکتر باشد",
    }),
});
export type LoginFormSchemaType = z.infer<typeof LoginFormSchema>;
