"use client";

import { Calendar } from "lucide-react";

import type { MealPlannerProps } from "@/features/meal-planner/components/meal-planner/meal-planner.types";
import { cn } from "@/lib/utils";

export const MealPlanner = ({ className }: MealPlannerProps) => (
  <div className={cn("space-y-6", className)}>
    <div>
      <h1 className="font-kalameh text-2xl font-bold text-foreground">
        برنامه غذایی
      </h1>
      <p className="mt-1 font-kalameh text-sm text-muted-foreground">
        وعده‌های هفتگی را برنامه‌ریزی کنید
      </p>
    </div>

    <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-16">
      <Calendar className="size-14 text-muted-foreground/50" />
      <p className="mt-4 font-kalameh text-sm text-muted-foreground">
        هنوز وعده‌ای برنامه‌ریزی نشده
      </p>
    </div>
  </div>
);
