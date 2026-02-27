"use client";

import Link from "next/link";

import { ArrowRight, ChefHat } from "lucide-react";

import type { RecipeDetailProps } from "@/features/recipe-detail/components/recipe-detail/recipe-detail.types";
import { cn } from "@/lib/utils";

export const RecipeDetail = ({
  recipeId,
  className,
}: RecipeDetailProps) => (
  <div className={cn("space-y-6", className)}>
    <Link
      href="/recipes"
      className="inline-flex items-center gap-2 font-kalameh text-sm text-muted-foreground hover:text-foreground"
    >
      <ArrowRight className="size-4" />
      بازگشت به دستورها
    </Link>

    <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-16">
      <ChefHat className="size-14 text-muted-foreground/50" />
      <p className="mt-4 font-kalameh text-sm text-muted-foreground">
        دستور یافت نشد
      </p>
      <p className="mt-1 font-kalameh text-xs text-muted-foreground">
        شناسه: {recipeId}
      </p>
      <Link
        href="/recipes"
        className="mt-3 rounded-lg border border-border bg-card px-4 py-2 font-kalameh text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground"
      >
        لیست دستورها
      </Link>
    </div>
  </div>
);
