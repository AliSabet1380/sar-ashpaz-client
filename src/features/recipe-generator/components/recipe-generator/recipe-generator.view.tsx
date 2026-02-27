"use client";

import { useState } from "react";

import { ChefHat, Sparkles } from "lucide-react";

import type { RecipeGeneratorProps } from "@/features/recipe-generator/components/recipe-generator/recipe-generator.types";
import { cn } from "@/lib/utils";

export const RecipeGenerator = ({ className }: RecipeGeneratorProps) => {
  const [generating, setGenerating] = useState(false);

  return (
    <div className={cn("space-y-8", className)}>
      <div className="text-center">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-primary/15 text-primary">
          <Sparkles className="size-8" strokeWidth={1.5} />
        </div>
        <h1 className="font-kalameh text-2xl font-bold text-foreground">
          ساخت دستور با هوش مصنوعی
        </h1>
        <p className="mt-2 font-kalameh text-sm text-muted-foreground">
          بر اساس مواد موجود دستور جدید بسازید
        </p>
      </div>

      <div className="mx-auto max-w-2xl rounded-xl border border-border bg-card p-6">
        <p className="mb-4 font-kalameh text-sm text-muted-foreground">
          این بخش به‌زودی با فرم مواد و ترجیحات در دسترس خواهد بود.
        </p>
        <button
          type="button"
          disabled={generating}
          onClick={() => setGenerating(true)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 font-kalameh font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
        >
          {generating ? (
            "در حال ساخت..."
          ) : (
            <>
              <ChefHat className="size-5" />
              ساخت دستور
            </>
          )}
        </button>
      </div>
    </div>
  );
};
