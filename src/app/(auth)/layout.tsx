import Link from "next/link";

import {
  ArrowRight,
  BookOpen,
  ChefHat,
  Globe,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";

const AuthLayout = ({ children }: { children: Readonly<React.ReactNode> }) => {
  return (
    <div className="grid min-h-screen w-full grid-cols-1 md:grid-cols-2">
      <aside className="relative hidden overflow-hidden md:block" aria-hidden>
        <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-muted to-secondary/10" />
        <div className="auth-layout-panel-pattern" />

        <div className="relative flex h-full flex-col items-center justify-center px-8 py-14">
          {/* Center: logo + title + tagline */}
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="flex size-20 items-center justify-center rounded-2xl bg-primary/15 text-primary shadow-lg ring-1 ring-primary/20">
              <ChefHat className="size-10" strokeWidth={1.5} />
            </div>
            <h1
              className="font-kalameh text-3xl font-bold text-foreground"
              dir="rtl"
              lang="fa"
            >
              سرآشپز
            </h1>
            <p
              className="max-w-[260px] font-kalameh text-sm text-muted-foreground"
              dir="rtl"
              lang="fa"
            >
              دستور پخت با هوش مصنوعی برای هر نوع غذا
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1.5 text-xs font-medium text-primary">
              <Sparkles className="size-3.5" strokeWidth={1.5} />
              هوش مصنوعی
            </span>
          </div>

          {/* Three feature boxes */}
          <div className="mt-8 flex w-full justify-center gap-4">
            <div className="rounded-2xl border border-border bg-card/95 p-5 shadow-lg shadow-primary/5 ring-1 ring-border/80 transition-all hover:shadow-xl hover:shadow-primary/10 hover:ring-primary/20">
              <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/15 ring-2 ring-primary/10 text-primary">
                <UtensilsCrossed className="size-6" strokeWidth={1.5} />
              </div>
              <p
                className="font-kalameh text-base font-semibold text-foreground"
                dir="rtl"
                lang="fa"
              >
                دستورهای متنوع
              </p>
              <p
                className="mt-1.5 font-kalameh text-xs leading-relaxed text-muted-foreground"
                dir="rtl"
                lang="fa"
              >
                صبحانه، ناهار، شام و دسر
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card/95 p-5 shadow-lg shadow-secondary/5 ring-1 ring-border/80 transition-all hover:shadow-xl hover:shadow-secondary/10 hover:ring-secondary/20">
              <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-secondary/15 ring-2 ring-secondary/10 text-secondary">
                <BookOpen className="size-6" strokeWidth={1.5} />
              </div>
              <p
                className="font-kalameh text-base font-semibold text-foreground"
                dir="rtl"
                lang="fa"
              >
                مراحل ساده
              </p>
              <p
                className="mt-1.5 font-kalameh text-xs leading-relaxed text-muted-foreground"
                dir="rtl"
                lang="fa"
              >
                راهنمای مرحله‌به‌مرحله و قابل فهم
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card/95 p-5 shadow-lg shadow-primary/5 ring-1 ring-border/80 transition-all hover:shadow-xl hover:shadow-primary/10 hover:ring-primary/20">
              <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/15 ring-2 ring-primary/10 text-primary">
                <Globe className="size-6" strokeWidth={1.5} />
              </div>
              <p
                className="font-kalameh text-base font-semibold text-foreground"
                dir="rtl"
                lang="fa"
              >
                غذاهای محلی و بین‌المللی
              </p>
              <p
                className="mt-1.5 font-kalameh text-xs leading-relaxed text-muted-foreground"
                dir="rtl"
                lang="fa"
              >
                از هر فرهنگ و سبک آشپزی
              </p>
            </div>
          </div>

          <div className="mt-10 w-full max-w-sm">
            <div className="rounded-2xl border border-border bg-card/80 p-5 text-end shadow-md ring-1 ring-border/80 backdrop-blur-sm">
              <p className="font-kalameh text-xs leading-relaxed text-muted-foreground">
                با ورود یا ثبت‌نام، به هزاران دستور دسترسی دارید و می‌توانید
                دستورهای مورد علاقه را ذخیره و لیست خرید تهیه کنید
              </p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex flex-1 flex-col bg-background">
        <header className="flex justify-end px-6 pt-6 md:px-10 md:pt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            بازگشت
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </Link>
        </header>
        <div className="flex h-full w-full flex-col justify-center px-6 md:px-12">
          {children}
        </div>
        <footer className="py-4 text-center">
          <p className="font-kalameh text-xs text-muted-foreground">
            ساخته شده با ❤️ توسط{" "}
            <Link
              href="https://github.com/AliSabet1380"
              target="_blank"
              className="text-primary hover:underline"
            >
              علی ثابت
            </Link>
          </p>
        </footer>
      </main>
    </div>
  );
};

export default AuthLayout;
