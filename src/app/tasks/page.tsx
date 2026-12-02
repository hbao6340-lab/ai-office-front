"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Plus, Filter, List } from "lucide-react";

export default function TasksPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");

  useEffect(() => {
    api.get("/tasks").then((r) => { setTasks(r.data.data || []); setLoading(false); });
  }, []);

  const createTask = async () => {
    await api.post("/tasks", { title: newTitle, description: newDesc, departmentId: "d7b6ff45-4a18-4764-b955-887c781ed627" });
    setNewTitle(""); setNewDesc("");
    api.get("/tasks").then((r) => setTasks(r.data.data || []));
  };

  if (loading) return <div className="flex h-64 items-center justify-center">Đang tải...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Nhiệm vụ</h1>
          <p className="text-gray-600 dark:text-gray-400">Quản lý nhiệm vụ của toàn bộ tổ chức</p>
        </div>
        <button
          onClick={createTask}
          disabled={!newTitle}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm disabled:opacity-50"
        >
          <Plus size={16} /> Tạo nhiệm vụ
        </button>
      </div>
      <div className="flex gap-2 mb-4">
        <input
          className="flex-1 pl-4 h-10 rounded border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Tiêu đề nhiệm vụ mới"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <input
          className="flex-1 pl-4 h-10 rounded border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Mô tả"
          value={newDesc}
          onChange={(e) => setNewDesc(e.target.value)}
        />
      </div>
      <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-700/50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400">Tiêu đề</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400">Phòng ban</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400">Trạng thái</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400">Ưu tiên</th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 dark:text-gray-400">Người thực hiện</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {tasks.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                <td className="px-4 py-3 text-gray-900 dark:text-white">{t.title}</td>
                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">{t.department?.name}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-semibold px-2 py-1 rounded ${t.status === "Completed" ? "bg-green-100 text-green-700" : t.status === "Failed" ? "bg-red-100 text-red-700" : "bg-gray-100 text-gray-700"}`}>{t.status}</span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">{t.priority}</td>
                <td className="px-4 py-3 text-right text-sm text-gray-600 dark:text-gray-300">{t.assignedAgent?.displayName || "Chưa phân công"}</td>
              </tr>
            ))}
            {tasks.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">Chưa có nhiệm vụ nào</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
