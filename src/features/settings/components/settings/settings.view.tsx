"use client";

import { Settings as SettingsIcon } from "lucide-react";

import type { SettingsProps } from "@/features/settings/components/settings/settings.types";
import { cn } from "@/lib/utils";

export const Settings = ({ className }: SettingsProps) => (
  <div className={cn("space-y-6", className)}>
    <div>
      <h1 className="font-kalameh text-2xl font-bold text-foreground">
        تنظیمات
      </h1>
      <p className="mt-1 font-kalameh text-sm text-muted-foreground">
        حساب و ترجیحات شما
      </p>
    </div>

    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center gap-3 text-muted-foreground">
        <SettingsIcon className="size-5" />
        <p className="font-kalameh text-sm">
          بخش تنظیمات به‌زودی در دسترس خواهد بود.
        </p>
      </div>
    </div>
  </div>
);
