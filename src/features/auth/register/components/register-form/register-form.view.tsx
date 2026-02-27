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
  RegisterFormSchema,
  type RegisterFormSchemaType,
} from "@/features/auth/register/components/register-form/schema/register-form.schema";

import { cn } from "@/lib/utils";

import type { RegisterFormProps } from "@/features/auth/register/components/register-form/register-form.types";

export const RegisterForm = ({
  className,
  onSubmit,
  disabled,
  defaultValues,
}: RegisterFormProps) => {
  const form = useForm<RegisterFormSchemaType>({
    resolver: zodResolver(RegisterFormSchema),
    defaultValues,
  });

  return (
    <Form {...form}>
      <div
        className={cn(
          "w-full rounded-2xl border border-border bg-card/95 px-10 py-5 shadow-lg shadow-primary/5 ring-1 ring-border/80 backdrop-blur-sm",
          className,
        )}
      >
        <div className="mb-4 text-center">
          <h2 className="font-kalameh text-xl font-bold text-foreground">
            ثبت‌نام
          </h2>
          <p className="mt-1 font-kalameh text-sm text-muted-foreground">
            برای دسترسی به دستورها حساب بسازید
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
          <FormField
            name="passwordConfirmation"
            control={form.control}
            render={({ field }) => (
              <FormItem className="space-y-1.5">
                <FormLabel className="font-kalameh text-foreground">
                  تکرار رمز عبور
                </FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="رمز عبور را دوباره وارد کنید"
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
            ثبت‌نام
          </Button>
        </form>

        <p className="mt-4 text-center font-kalameh text-sm text-muted-foreground">
          قبلاً حساب دارید؟{" "}
          <Link
            href="/login"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            ورود
          </Link>
        </p>
      </div>
    </Form>
  );
};
