import LocalFont from "next/font/local";

export const snapp = LocalFont({
  src: [
    {
      path: "../../public/fonts/snapp/snapp.woff2",
    },
  ],
});

export const kalameh = LocalFont({
  src: [
    {
      path: "../../public/fonts/kalameh/KalamehWebFaNum-Regular.woff",
      weight: "400",
    },
    {
      path: "../../public/fonts/kalameh/KalamehWebFaNum-Medium.woff",
      weight: "500",
    },
    {
      path: "../../public/fonts/kalameh/KalamehWebFaNum-SemiBold.woff",
      weight: "600",
    },
    {
      path: "../../public/fonts/kalameh/KalamehWebFaNum-Bold.woff",
      weight: "700",
    },
  ],
});
