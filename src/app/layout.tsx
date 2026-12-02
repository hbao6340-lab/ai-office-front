"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Sidebar from "@/components/sidebar";
import Header from "@/components/header";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("aivo_token");
    if (!token && pathname !== "/login") router.replace("/login");
  }, [pathname, router]);

  const isLogin = pathname === "/login";

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {!isLogin && (
        <aside className={`fixed inset-y-0 left-0 z-20 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ${
          collapsed ? "-translate-x-full" : "translate-x-0"
        }`}>
          <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
        </aside>
      )}
      {!isLogin && collapsed && (
        <div className="fixed inset-y-0 left-0 z-30 bg-gray-900/50 backdrop-blur-sm hidden md:hidden" onClick={() => setCollapsed(false)} />
      )}
      <div className={`flex-1 flex flex-col ${
        !isLogin ? (collapsed ? "pl-0 md:pl-0" : "pl-64") : ""
      }`}>
        {!isLogin && <Header onToggle={() => setCollapsed(!collapsed)} />}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
