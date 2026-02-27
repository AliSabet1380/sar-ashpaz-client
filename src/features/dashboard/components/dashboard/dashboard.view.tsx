"use client";

import Link from "next/link";

import { ChefHat, UtensilsCrossed, Calendar } from "lucide-react";

import type { DashboardProps } from "@/features/dashboard/components/dashboard/dashboard.types";
import { cn } from "@/lib/utils";

const STATS = [
  { label: "تعداد دستورها", value: 0, icon: ChefHat, href: "/recipes" },
  { label: "مواد انبار", value: 0, icon: UtensilsCrossed, href: "/pantry" },
  { label: "وعده‌های این هفته", value: 0, icon: Calendar, href: "/meal-plan" },
] as const;

export const Dashboard = ({ className }: DashboardProps) => (
  <div className={cn("space-y-8", className)}>
    <div>
      <h1 className="font-kalameh text-2xl font-bold text-foreground">
        داشبورد
      </h1>
      <p className="mt-1 font-kalameh text-sm text-muted-foreground">
        خلاصه آشپزی شما
      </p>
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {STATS.map(({ label, value, icon: Icon, href }) => (
        <Link
          key={href}
          href={href}
          className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md"
        >
          <div className="flex size-12 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Icon className="size-6" strokeWidth={1.5} />
          </div>
          <div>
            <p className="font-kalameh text-sm text-muted-foreground">
              {label}
            </p>
            <p className="font-kalameh text-xl font-bold text-foreground">
              {value}
            </p>
          </div>
        </Link>
      ))}
    </div>

    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <section className="rounded-xl border border-border bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-kalameh font-semibold text-foreground">
            دستورهای اخیر
          </h2>
          <Link
            href="/recipes"
            className="font-kalameh text-sm font-medium text-primary hover:underline"
          >
            همه
          </Link>
        </div>
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <ChefHat className="size-12 text-muted-foreground/50" />
          <p className="mt-2 font-kalameh text-sm text-muted-foreground">
            هنوز دستوری ندارید. اولین دستور را بسازید.
          </p>
          <Link
            href="/generate"
            className="mt-3 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 font-kalameh text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            ساخت دستور
          </Link>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-kalameh font-semibold text-foreground">
            وعده‌های پیش‌رو
          </h2>
          <Link
            href="/meal-plan"
            className="font-kalameh text-sm font-medium text-primary hover:underline"
          >
            تقویم
          </Link>
        </div>
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <Calendar className="size-12 text-muted-foreground/50" />
          <p className="mt-2 font-kalameh text-sm text-muted-foreground">
            هنوز وعده‌ای برنامه‌ریزی نشده
          </p>
          <Link
            href="/meal-plan"
            className="mt-3 inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 font-kalameh text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            برنامه غذایی
          </Link>
        </div>
      </section>
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Link
        href="/generate"
        className="flex items-center gap-4 rounded-xl border border-border bg-primary/10 p-6 transition-colors hover:bg-primary/15"
      >
        <div className="flex size-12 items-center justify-center rounded-xl bg-card text-primary shadow-sm">
          <ChefHat className="size-6" strokeWidth={1.5} />
        </div>
        <div>
          <h3 className="font-kalameh font-semibold text-foreground">
            ساخت دستور با هوش مصنوعی
          </h3>
          <p className="mt-1 font-kalameh text-sm text-muted-foreground">
            با مواد موجود دستور جدید بسازید
          </p>
        </div>
      </Link>
      <Link
        href="/pantry"
        className="flex items-center gap-4 rounded-xl border border-border bg-card p-6 transition-colors hover:bg-accent/50"
      >
        <div className="flex size-12 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
          <UtensilsCrossed className="size-6" strokeWidth={1.5} />
        </div>
        <div>
          <h3 className="font-kalameh font-semibold text-foreground">
            مدیریت انبار
          </h3>
          <p className="mt-1 font-kalameh text-sm text-muted-foreground">
            مواد و تاریخ انقضا را مدیریت کنید
          </p>
        </div>
      </Link>
    </div>
  </div>
);
