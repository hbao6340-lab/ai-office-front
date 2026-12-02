"use client";

import { useState } from "react";
import { Menu, Sun, Moon, Search, Bell as BellIcon, User } from "lucide-react";

export default function Header({ onToggle }: { onToggle: () => void }) {
  const [userMenu, setUserMenu] = useState(false);
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6">
      <button onClick={onToggle} className="mr-2 flex items-center text-gray-600 dark:text-gray-300">
        <Menu size={20} />
      </button>
      <div className="flex-1 relative max-w-md">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Tìm kiếm toàn văn..."
          className="w-full pl-10 pr-4 h-9 rounded-md border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
          <BellIcon size={20} />
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-700">
          <div className="text-right hidden md:block">
            <p className="text-sm font-medium text-gray-900 dark:text-white">Nguyễn Văn CEO</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Giám đốc · CEO</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">CEO</div>
        </div>
      </div>
    </header>
  );
}
