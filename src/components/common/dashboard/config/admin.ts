import type { AppSidebarProps } from "@/components/common/dashboard/dashboard.types";

export const adminSidebarConfig: AppSidebarProps = {
  header: {
    title: "پنل مدیریت",
    subtitle: "نسخه سازمانی",
    icon: "LayoutDashboard",
    href: "/",
  },
  linkItems: [
    {
      title: "خانه",
      url: "/",
      icon: "Home",
    },
  ],
  menuItems: [
    {
      title: "غرفه ها",
      url: "/admin/vendors",
      icon: "LayoutDashboard",
    },

    // {
    //   title: "محصولات",
    //   url: "/admin/products",
    //   icon: "FileText",
    // },
    {
      title: "کاربران",
      url: "/admin/users",
      icon: "Users",
    },
    // {
    //   title: "سفارش ها",
    //   url: "/admin/orders",
    //   icon: "ShoppingCart",
    // },
  ],
  // settingsItems: [
  //   {
  //     title: "تنظیمات",
  //     url: "/settings",
  //     icon: "Settings",
  //   },
  // ],
  showUser: true,
};
