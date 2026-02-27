"use client";

import { AlertCircle } from "lucide-react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const ErrorPage = ({ error, reset }: ErrorPageProps) => (
  <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6">
    <div className="flex size-16 items-center justify-center rounded-2xl bg-destructive/15 text-destructive">
      <AlertCircle className="size-8" strokeWidth={1.5} />
    </div>
    <div className="text-center">
      <h1 className="font-kalameh text-2xl font-bold text-foreground">
        خطایی رخ داد
      </h1>
      <p className="mt-2 font-kalameh text-sm text-muted-foreground">
        {error.message || "لطفاً دوباره تلاش کنید."}
      </p>
    </div>
    <button
      type="button"
      onClick={reset}
      className="rounded-xl border border-border bg-card px-4 py-2 font-kalameh text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
    >
      تلاش مجدد
    </button>
  </main>
);

export default ErrorPage;
