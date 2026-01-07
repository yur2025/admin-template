"use client";
import AppSidebar from "@/components/sidebar/Sidebar";
import { AuthGuard } from "@/guard/auth/AuthGuard";
import AppHeader from "@/layout/AppHeader";
import AuthProvider from "@/providers/AuthProvider";
import { useMenuStore } from "@/store/menu.store";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isExpanded, isHovered, isMobileOpen } = useMenuStore();

  // Dynamic class for main content margin based on sidebar state
  const mainContentMargin = isMobileOpen
    ? "ml-0"
    : isExpanded || isHovered
    ? "lg:ml-[290px]"
    : "lg:ml-[90px]";
  return (
    // <AuthProvider>
    // <AuthGuard>
    <div className="min-h-screen xl:flex">
      <AppSidebar />
      <div
        className={`flex-1 transition-all duration-300 ease-in-out bg-white dark:bg-gray-900 ${mainContentMargin}`}
      >
        <AppHeader />
        <div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6">
          {children}
        </div>
      </div>
    </div>

    // </AuthGuard>
    // </AuthProvider>
  );
}
