"use client";

import { ShoppingCart } from "lucide-react";

import type { ShoppingListProps } from "@/features/shopping-list/components/shopping-list/shopping-list.types";
import { cn } from "@/lib/utils";

export const ShoppingList = ({ className }: ShoppingListProps) => (
  <div className={cn("space-y-6", className)}>
    <div>
      <h1 className="font-kalameh text-2xl font-bold text-foreground">
        لیست خرید
      </h1>
      <p className="mt-1 font-kalameh text-sm text-muted-foreground">
        اقلام مورد نیاز برای خرید
      </p>
    </div>

    <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-16">
      <ShoppingCart className="size-14 text-muted-foreground/50" />
      <p className="mt-4 font-kalameh text-sm text-muted-foreground">
        لیست خرید خالی است
      </p>
    </div>
  </div>
);
