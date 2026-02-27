import Link from "next/link";

import { FileQuestion } from "lucide-react";

const NotFoundPage = () => (
  <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6">
    <div className="flex size-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
      <FileQuestion className="size-8" strokeWidth={1.5} />
    </div>
    <div className="text-center">
      <h1 className="font-kalameh text-2xl font-bold text-foreground">
        صفحه پیدا نشد
      </h1>
      <p className="mt-2 font-kalameh text-sm text-muted-foreground">
        آدرسی که دنبالش هستید وجود ندارد.
      </p>
    </div>
    <Link
      href="/"
      className="rounded-xl border border-border bg-card px-4 py-2 font-kalameh text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
    >
      بازگشت به خانه
    </Link>
  </main>
);

export default NotFoundPage;
