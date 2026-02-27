"use client";

import Link from "next/link";

import {
  ChefHat,
  Sparkles,
  UtensilsCrossed,
  BookOpen,
  Calendar,
  ShoppingCart,
  Globe,
  ArrowLeft,
} from "lucide-react";

const FEATURE_CARDS = [
  {
    icon: Sparkles,
    title: "دستور با هوش مصنوعی",
    description:
      "با مواد موجود در انبارتان، دستور پخت شخصی‌سازی‌شده پیشنهاد بگیرید.",
  },
  {
    icon: UtensilsCrossed,
    title: "مدیریت انبار",
    description: "مواد، مقدار و تاریخ انقضا را یک‌جا ببینید و مدیریت کنید.",
  },
  {
    icon: Calendar,
    title: "برنامه غذایی هوشمند",
    description: "وعده‌های هفتگی را روی تقویم بچینید و طبق آن خرید کنید.",
  },
  {
    icon: BookOpen,
    title: "کتابخانه دستورها",
    description: "دستورهای محبوب خود را ذخیره و دسته‌بندی کنید.",
  },
  {
    icon: ShoppingCart,
    title: "لیست خرید خودکار",
    description: "بر اساس برنامه غذایی، لیست خریدتان خودکار آماده می‌شود.",
  },
] as const;

const STEP_CARDS = [
  {
    step: "۱",
    title: "مواد را اضافه کنید",
    text: "انبار را پر کنید تا بدانیم چه چیزهایی در دسترس دارید.",
  },
  {
    step: "۲",
    title: "دستور پیشنهاد بگیرید",
    text: "هوش مصنوعی بر اساس مواد، سلیقه و زمان شما، دستور پخت می‌سازد.",
  },
  {
    step: "۳",
    title: "برنامه‌ریزی و خرید",
    text: "برنامه غذایی بچینید و لیست خرید خودکار دریافت کنید.",
  },
] as const;

export default function LandingPage() {
  return (
    <div className="w-full space-y-16 sm:space-y-20">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-border bg-linear-to-br from-primary/10 via-card to-secondary/10 px-6 py-16 shadow-2xl shadow-primary/10 ring-1 ring-border/80 sm:px-10 sm:py-20 md:px-14 md:py-24">
        <div className="absolute left-0 top-0 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute bottom-0 right-0 size-96 translate-x-1/4 translate-y-1/4 rounded-full bg-secondary/15 blur-3xl" />

        <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center gap-6">
          <div className="inline-flex items-center justify-center rounded-2xl bg-primary/15 p-4 text-primary shadow-lg ring-2 ring-primary/20">
            <ChefHat className="size-10 sm:size-12" strokeWidth={1.5} />
          </div>
          <h1 className="font-kalameh text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            سرآشپز
          </h1>
          <p className="max-w-2xl font-kalameh text-base text-muted-foreground sm:text-lg">
            اپلیکیشن هوشمند برای ساخت دستور پخت، مدیریت انبار و برنامه‌ریزی
            وعده‌های غذایی — همه در یک جای ساده و زیبا.
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-kalameh text-base font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              شروع رایگان
              <Sparkles className="size-5" strokeWidth={1.5} />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-primary/40 bg-primary/5 px-6 py-3.5 font-kalameh text-base font-semibold text-primary transition-all hover:bg-primary/10 hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              ورود
              <ArrowLeft className="size-5" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
            <Sparkles className="size-4 text-primary" strokeWidth={1.5} />
            <span className="font-kalameh text-xs font-medium text-primary">
              هوش مصنوعی برای آشپزی روزمره شما
            </span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="space-y-6">
        <div className="text-center">
          <h2 className="font-kalameh text-2xl font-bold text-foreground sm:text-3xl">
            همه‌چیز برای یک آشپزخانه هوشمند
          </h2>
          <p className="mt-2 font-kalameh text-sm text-muted-foreground sm:text-base">
            از ایده‌پردازی برای شام تا خرید، همه را به سرآشپز بسپارید.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_CARDS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-lg shadow-primary/5 ring-1 ring-border/80 transition-all hover:border-primary/25 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-2 ring-primary/15">
                <Icon className="size-6" strokeWidth={1.5} />
              </div>
              <div className="flex flex-1 flex-col gap-2 text-right">
                <h3 className="font-kalameh text-lg font-semibold text-foreground">
                  {title}
                </h3>
                <p className="font-kalameh text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="space-y-6">
        <div className="text-center">
          <h2 className="font-kalameh text-2xl font-bold text-foreground sm:text-3xl">
            چطور کار می‌کند؟
          </h2>
          <p className="mt-2 font-kalameh text-sm text-muted-foreground sm:text-base">
            در سه قدم ساده از ایده تا بشقاب.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {STEP_CARDS.map(({ step, title, text }) => (
            <div
              key={step}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 text-right shadow-md shadow-primary/5 ring-1 ring-border/80"
            >
              <div className="inline-flex size-8 items-center justify-center rounded-full bg-primary/10 font-kalameh text-sm font-semibold text-primary">
                {step}
              </div>
              <h3 className="font-kalameh text-base font-semibold text-foreground">
                {title}
              </h3>
              <p className="font-kalameh text-sm leading-relaxed text-muted-foreground">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="rounded-3xl border border-border bg-linear-to-br from-primary/5 to-secondary/5 p-8 text-center shadow-xl shadow-primary/10 ring-1 ring-border/80 sm:p-12">
        <Globe className="mx-auto size-12 text-primary/80" strokeWidth={1.5} />
        <h2 className="mt-4 font-kalameh text-2xl font-bold text-foreground sm:text-3xl">
          همین امروز آشپزی هوشمند را شروع کنید
        </h2>
        <p className="mx-auto mt-2 max-w-md font-kalameh text-sm text-muted-foreground sm:text-base">
          فقط چند ثانیه با یک تجربه جدید در آشپزی فاصله دارید. ثبت‌نام کنید و
          اولین دستور خود را با هوش مصنوعی بسازید.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 font-kalameh text-base font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Sparkles className="size-5" strokeWidth={1.5} />
            ثبت‌نام رایگان
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-1 font-kalameh text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            قبلاً حساب دارید؟{" "}
            <span className="text-primary underline-offset-4 hover:underline">
              وارد شوید
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
