"use client";

import Link from "next/link";

import { ChefHat } from "lucide-react";

import type { MyRecipesProps } from "@/features/my-recipes/components/my-recipes/my-recipes.types";
import { cn } from "@/lib/utils";

export const MyRecipes = ({ className }: MyRecipesProps) => (
  <div className={cn("space-y-6", className)}>
    <div>
      <h1 className="font-kalameh text-2xl font-bold text-foreground">
        دستورهای من
      </h1>
      <p className="mt-1 font-kalameh text-sm text-muted-foreground">
        همه دستورهای ذخیره‌شده شما
      </p>
    </div>

    <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-16">
      <ChefHat className="size-14 text-muted-foreground/50" />
      <p className="mt-4 font-kalameh text-sm text-muted-foreground">
        هنوز دستوری ذخیره نکرده‌اید
      </p>
      <Link
        href="/generate"
        className="mt-3 rounded-lg bg-primary px-4 py-2 font-kalameh text-sm font-medium text-primary-foreground hover:bg-primary/90"
      >
        ساخت دستور
      </Link>
    </div>
  </div>
);
