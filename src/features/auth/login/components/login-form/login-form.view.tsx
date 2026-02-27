"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import {
  LoginFormSchema,
  type LoginFormSchemaType,
} from "@/features/auth/login/components/login-form/schema/login-from.schema";

import { cn } from "@/lib/utils";

import type { LoginFormProps } from "@/features/auth/login/components/login-form/login-form.types";

export const LoginForm = ({
  className,
  onSubmit,
  disabled,
  defaultValues,
}: LoginFormProps) => {
  const form = useForm<LoginFormSchemaType>({
    resolver: zodResolver(LoginFormSchema),
    defaultValues,
  });

  return (
    <Form {...form}>
      <div
        className={cn(
          "w-full  rounded-2xl border border-border bg-card/95 px-10 py-5 shadow-lg shadow-primary/5 ring-1 ring-border/80 backdrop-blur-sm",
          className,
        )}
      >
        <div className="mb-4 text-center">
          <h2 className="font-kalameh text-xl font-bold text-foreground">
            ورود
          </h2>
          <p className="mt-1 font-kalameh text-sm text-muted-foreground">
            برای دسترسی به دستورها وارد شوید
          </p>
        </div>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
          dir="rtl"
        >
          <FormField
            name="username"
            control={form.control}
            render={({ field }) => (
              <FormItem className="space-y-1.5">
                <FormLabel className="font-kalameh text-foreground">
                  نام کاربری
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="نام کاربری را وارد کنید"
                    className="h-10 rounded-xl border-border font-kalameh"
                    dir="rtl"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="font-kalameh text-xs" />
              </FormItem>
            )}
          />
          <FormField
            name="password"
            control={form.control}
            render={({ field }) => (
              <FormItem className="space-y-1.5">
                <FormLabel className="font-kalameh text-foreground">
                  رمز عبور
                </FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="رمز عبور را وارد کنید"
                    className="h-10 rounded-xl border-border font-kalameh"
                    dir="rtl"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="font-kalameh text-xs" />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            disabled={disabled}
            className="mt-0.5 h-10 w-full rounded-xl font-kalameh"
          >
            ورود
          </Button>
        </form>

        <p className="mt-4 text-center font-kalameh text-sm text-muted-foreground">
          حساب ندارید؟{" "}
          <Link
            href="/register"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            ثبت‌نام
          </Link>
        </p>
      </div>
    </Form>
  );
};
