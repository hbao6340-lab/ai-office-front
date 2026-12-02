"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Bot,
  Building2,
  Users,
  CheckSquare,
  FileText,
  Shield,
  Calendar,
  BarChart3,
  Settings,
  MessageCircle,
  LogOut,
  BookOpen,
  Bell,
} from "lucide-react";

const navItems = [
  { name: "Bảng điều khiển Giám đốc", href: "/dashboard", icon: LayoutDashboard },
  { name: "Trung tâm lệnh AI", href: "/ai-office", icon: MessageCircle },
  { name: "Phòng ban", href: "#", icon: Building2, hasChildren: true },
  { name: "Nhân viên AI", href: "/agents", icon: Bot },
  { name: "Nhiệm vụ", href: "/tasks", icon: CheckSquare },
  { name: "Trung tâm phê duyệt", href: "/approvals", icon: Shield },
  { name: "Trung tâm tài liệu", href: "/documents", icon: FileText },
  { name: "Lịch làm việc", href: "/calendar", icon: Calendar },
  { name: "Báo cáo", href: "/reports", icon: BarChart3 },
  { name: "Cơ sở tri thức", href: "/knowledge", icon: BookOpen },
  { name: "Thông báo", href: "/notifications", icon: Bell },
  { name: "Cài đặt hệ thống", href: "/settings", icon: Settings },
];

const depts = [
  { code: "doan", name: "Công tác Đoàn", href: "/departments/doan" },
  { code: "tuyen-truyen", name: "Công tác Tuyên truyền", href: "/departments/tuyen-truyen" },
  { code: "ho-so-doi-tuong", name: "Hồ sơ đối tượng", href: "/departments/ho-so-doi-tuong" },
  { code: "hanh-chinh", name: "Quản lý hành chính", href: "/departments/hanh-chinh" },
];

export default function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full p-3">
      <div className="flex items-center gap-3 px-3 mb-6">
        <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold">
          VO
        </div>
        <span className={collapsed ? "hidden" : "font-semibold text-gray-800 dark:text-white"}>
          Văn phòng AI
        </span>
      </div>
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          if (item.hasChildren) {
            return (
              <div key={item.name} className="px-3">
                <div className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {item.name}
                </div>
                <div className="space-y-0.5">
                  {depts.map((d) => {
                    const deptActive = pathname === d.href;
                    return (
                      <Link
                        key={d.code}
                        href={d.href}
                        className={`flex items-center gap-3 px-4 py-2 text-sm rounded transition ${
                          deptActive
                            ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                            : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        }`}
                      >
                        <Building2 size={14} />
                        <span className={collapsed ? "hidden" : "block"}>{d.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          }
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2.5 text-sm rounded transition ${
                active
                  ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                  : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              <Icon size={16} />
              <span className={collapsed ? "hidden" : "block"}>{item.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto pt-4 px-3 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={onToggle}
          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
        >
          <LogOut size={16} />
          <span className={collapsed ? "hidden" : "block"}>Đăng xuất</span>
        </button>
      </div>
    </div>
  );
}
