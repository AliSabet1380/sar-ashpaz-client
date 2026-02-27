import type { AppSidebarProps } from "@/components/common/dashboard/dashboard.types";

export const vendorSidebarConfig: AppSidebarProps = {
  header: {
    title: "پنل فروشنده",
    subtitle: "مدیریت فروشگاه",
    icon: "Store",
    href: "/vendor/dashboard",
  },
  linkItems: [],
  menuItems: [
    {
      title: "داشبورد",
      url: "/vendor/dashboard",
      icon: "BarChart3",
    },
    {
      title: "محصولات",
      url: "/vendor/products",
      icon: "Package",
    },
    {
      title: "افزودن محصول",
      url: "/vendor/products/new",
      icon: "ShoppingBag",
    },
    {
      title: "سفارشات",
      url: "/vendor/orders",
      icon: "ShoppingBag",
    },
  ],
  settingsItems: [
    {
      title: "تنظیمات فروشگاه",
      url: "/vendor/settings",
      icon: "Settings",
    },
  ],
  showUser: true,
};
