import { Navbar } from "@/components/navbar";

const DashboardLayout = ({
  children,
}: {
  children: Readonly<React.ReactNode>;
}) => (
  <div className="min-h-screen bg-background" dir="rtl">
    <Navbar />
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {children}
    </main>
  </div>
);

export default DashboardLayout;
