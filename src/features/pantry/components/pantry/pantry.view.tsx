"use client";

import { Plus, UtensilsCrossed } from "lucide-react";

import type { PantryProps } from "@/features/pantry/components/pantry/pantry.types";
import { cn } from "@/lib/utils";

export const Pantry = ({ className }: PantryProps) => (
  <div className={cn("space-y-6", className)}>
    <div className="flex items-center justify-between">
      <div>
        <h1 className="font-kalameh text-2xl font-bold text-foreground">
          انبار
        </h1>
        <p className="mt-1 font-kalameh text-sm text-muted-foreground">
          مواد و تاریخ انقضا را مدیریت کنید
        </p>
      </div>
      <button
        type="button"
        className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 font-kalameh text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
      >
        <Plus className="size-5" />
        افزودن ماده
      </button>
    </div>

    <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-16">
      <UtensilsCrossed className="size-14 text-muted-foreground/50" />
      <p className="mt-4 font-kalameh text-sm text-muted-foreground">
        هنوز ماده‌ای در انبار ندارید
      </p>
      <button
        type="button"
        className="mt-3 rounded-lg bg-primary px-4 py-2 font-kalameh text-sm font-medium text-primary-foreground hover:bg-primary/90"
      >
        افزودن اولین ماده
      </button>
    </div>
  </div>
);
