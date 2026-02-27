"use client";

import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import { AppSidebar } from "@/components/common/dashboard";
import type { AppSidebarProps } from "@/components/common/dashboard/dashboard.types";

interface DashboardLayoutProps {
  children: React.ReactNode;
  sidebarConfig: AppSidebarProps;
}

export function DashboardLayout({
  children,
  sidebarConfig,
}: DashboardLayoutProps) {
  return (
    <SidebarProvider className="w-full h-screen">
      <AppSidebar {...sidebarConfig} />
      <SidebarInset>
        <header
          className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4"
          dir="rtl"
        >
          <SidebarTrigger className="-mr-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4" dir="rtl">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

