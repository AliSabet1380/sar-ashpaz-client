"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  ChefHat,
  Home,
  UtensilsCrossed,
  Settings,
  LogOut,
  Sparkles,
  BookOpen,
  User,
  Calendar,
  ShoppingCart,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import type { NavbarProps } from "@/components/navbar/navbar.types";

import { cn } from "@/lib/utils";

const DESKTOP_NAV_ITEMS = [
  { href: "/dashboard", icon: Home, label: "داشبورد" },
  { href: "/pantry", icon: UtensilsCrossed, label: "انبار" },
  { href: "/generate", icon: Sparkles, label: "دستور پخت" },
  { href: "/recipes", icon: BookOpen, label: "دستورها" },
  { href: "/meal-plan", icon: Calendar, label: "برنامه" },
  { href: "/shopping-list", icon: ShoppingCart, label: "لیست" },
] as const;

const MOBILE_SECONDARY_ITEMS = [
  { href: "/dashboard", icon: Home, label: "داشبورد" },
  { href: "/pantry", icon: UtensilsCrossed, label: "انبار" },
  { href: "/recipes", icon: BookOpen, label: "دستورها" },
  { href: "/meal-plan", icon: Calendar, label: "برنامه " },
  { href: "/shopping-list", icon: ShoppingCart, label: "لیست " },
  { href: "/profile", icon: User, label: "پروفایل" },
] as const;

const MOBILE_PRIMARY_ITEM = {
  href: "/generate",
  icon: Sparkles,
  label: "هوش‌پز",
} as const;

export const Navbar = ({ className }: NavbarProps) => {
  const pathname = usePathname();
  const rightMobileItems = MOBILE_SECONDARY_ITEMS.slice(0, 3);
  const leftMobileItems = MOBILE_SECONDARY_ITEMS.slice(3);

  return (
    <nav
      className={cn(
        "sticky top-0 z-50 border-b border-border bg-card",
        className,
      )}
      dir="rtl"
    >
      {/* Desktop top navbar */}
      <div className="hidden border-border/60 bg-card/95 backdrop-blur-sm md:block">
        <div className="mx-auto flex flex-row-reverse h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: settings + logout */}
          <div className="flex items-center gap-2">
            <Link
              href="/settings"
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              aria-label="تنظیمات"
            >
              <Settings className="size-5" />
            </Link>
            <Link
              href="/login"
              className="flex items-center gap-2 rounded-lg px-3 py-2 font-kalameh text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <LogOut className="size-4" />
              <span className="hidden sm:inline">خروج</span>
            </Link>
          </div>

          {/* Center: main navigation */}
          <div className="flex items-center gap-1">
            {DESKTOP_NAV_ITEMS.map(({ href, icon: Icon, label }) => {
              const isActive =
                pathname === href || pathname.startsWith(`${href}/`);

              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2 font-kalameh text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/15 text-primary"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                  )}
                >
                  <Icon className="size-4" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right: logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-kalameh text-lg font-semibold text-foreground"
          >
            <ChefHat className="size-6 text-primary" />
            <span>سرآشپز</span>
          </Link>
        </div>
      </div>

      {/* Mobile top header */}
      <div className="border-b border-border/80 bg-card/95 backdrop-blur-sm md:hidden">
        <div className="mx-auto flex flex-row-reverse h-12 max-w-7xl items-center justify-between  px-4">
          {/* Left: settings */}
          <div className="flex items-center gap-x-1">
            <Button asChild variant={"ghost"} size={"icon-sm"}>
              <Link
                href="/settings"
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                aria-label="تنظیمات"
              >
                <Settings className="size-5" />
              </Link>
            </Button>
            <Button asChild variant={"ghost"} size={"icon-sm"}>
              <Link
                href="/login"
                className="flex items-center gap-2 rounded-lg px-3 py-2 font-kalameh text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <LogOut className="size-4" />
                <span className="hidden sm:inline">خروج</span>
              </Link>
            </Button>
          </div>

          {/* Right: logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-kalameh text-base font-semibold text-foreground"
          >
            <ChefHat className="size-5 text-primary" />
            <span>سرآشپز</span>
          </Link>
        </div>
      </div>

      {/* Mobile bottom navigation */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 md:hidden">
        <div className="pointer-events-auto w-full ">
          <div className="relative flex h-13 w-full items-center justify-between rounded-t-3xl border-t border-border/80 bg-card/95 px-2 shadow-[0_-10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md">
            {/* SVG base notch for center action (cut-out going into the bar) */}
            <svg
              className="pointer-events-none absolute top-0 left-1/2 h-10 w-28 -translate-x-1/2 text-background"
              viewBox="0 0 100 40"
              preserveAspectRatio="none"
            >
              <path
                d="M0,0 L0,40 C20,40 35,20 50,20 C65,20 80,40 100,40 L100,0 Z"
                fill="currentColor"
              />
            </svg>

            {/* Center primary action button inside notch */}
            <div className="pointer-events-auto absolute -top-6 left-1/2 z-20 -translate-x-1/2">
              <Link
                href={MOBILE_PRIMARY_ITEM.href}
                className="flex size-12 items-center justify-center rounded-full border-4 border-card bg-primary text-xs font-kalameh font-semibold text-primary-foreground shadow-[0_18px_45px_rgba(0,0,0,0.35)] hover:scale-105"
              >
                <MOBILE_PRIMARY_ITEM.icon
                  className="size-4"
                  strokeWidth={1.5}
                />
              </Link>
            </div>

            {/* Bottom pill with grouped secondary items */}
            <div className="relative z-10 flex w-full items-center justify-between gap-1">
              {/* Right group: first three items */}
              <div className="flex flex-1 items-center justify-between gap-0.5 pr-2">
                {rightMobileItems.map(({ href, icon: Icon, label }) => {
                  const isActive =
                    pathname === href || pathname.startsWith(`${href}/`);

                  return (
                    <Link
                      key={href}
                      href={href}
                      className={cn(
                        "flex flex-1 flex-col items-center gap-0.5 text-[11px] font-kalameh transition-colors",
                        isActive
                          ? "text-primary"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <Icon className="size-[18px]" strokeWidth={1.5} />
                      <span className="leading-none font-medium">{label}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Spacer under center button */}
              <div className="w-14 shrink-0" />

              {/* Left group: last three items */}
              <div className="flex flex-1 items-center justify-between gap-0.5 pl-2">
                {leftMobileItems.map(({ href, icon: Icon, label }) => {
                  const isActive =
                    pathname === href || pathname.startsWith(`${href}/`);

                  return (
                    <Link
                      key={href}
                      href={href}
                      className={cn(
                        "flex flex-1 flex-col items-center gap-0.5 text-[10px] font-kalameh transition-colors",
                        isActive
                          ? "text-primary"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <Icon className="size-[18px]" strokeWidth={1.5} />
                      <span className="leading-none font-medium ">{label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
