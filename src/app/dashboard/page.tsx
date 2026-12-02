"use client";

import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { api } from "@/lib/api";
import {
  Users,
  CheckCircle,
  Clock,
  AlertTriangle,
  Inbox,
  FileText,
  Building2,
  Bot,
  Shield,
} from "lucide-react";

const statCards = [
  { label: "Tổng phòng ban", key: "departments", icon: Building2, color: "bg-blue-50" },
  { label: "Nhân viên AI", key: "agents", icon: Bot, color: "bg-indigo-50" },
  { label: "Đang thực hiện", key: "inProgress", icon: Clock, color: "bg-amber-50" },
  { label: "Hoàn thành", key: "completed", icon: CheckCircle, color: "bg-green-50" },
  { label: "Quá hạn", key: "overdue", icon: AlertTriangle, color: "bg-red-50" },
  { label: "Chờ phê duyệt", key: "pendingApprovals", icon: Shield, color: "bg-purple-50" },
];

export default function DashboardPage() {
  const [stats, setStats] = useState<any>({});
  const [departments, setDepartments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [dRes] = await Promise.all([api.get("/departments")]);
        if (!cancelled) setDepartments(dRes.data.data || []);
      } catch {}
      try {
        const tRes = await api.get("/tasks");
        const aRes = await api.get("/agents");
        if (!cancelled) {
          const tasks = tRes.data.data || [];
          const agents = aRes.data.data || [];
          setStats({
            departments: departments.length || 0,
            agents: agents.length,
            inProgress: tasks.filter((t: any) => t.status === "InProgress").length,
            completed: tasks.filter((t: any) => t.status === "Completed").length,
            overdue: 0,
            pendingApprovals: 0,
          });
        }
      } catch {}
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const deptStats = departments.map((d: any) => ({
    name: d.name,
    code: d.code,
    manager: d.managerAgentId ? "Đã phân công" : "Chưa phân công",
    open: d._count?.tasks || 0,
    completed: 0,
    overdue: 0,
    pending: 0,
    progress: 0,
  }));

  const chartData = [
    { name: "Đoàn", tasks: 4, completed: 3 },
    { name: "Tuyên truyền", tasks: 6, completed: 4 },
    { name: "Hồ sơ đối tượng", tasks: 3, completed: 2 },
    { name: "Hành chính", tasks: 5, completed: 5 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Bảng điều khiển Giám đốc</h1>
          <p className="text-gray-600 dark:text-gray-400">Tổng quan toàn bộ hoạt động tổ chức</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600">Xuất báo cáo</button>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm">Cập nhật ngay</button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map((c) => (
          <div key={c.label} className={`rounded-xl p-4 ${c.color} border border-gray-200 dark:border-gray-700`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{c.label}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats[c.key] || "--"}</p>
              </div>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white" className={c.color === "bg-blue-50" ? "bg-blue-500" : c.color === "bg-indigo-50" ? "bg-indigo-500" : c.color === "bg-amber-50" ? "bg-amber-500" : c.color === "bg-green-50" ? "bg-green-500" : c.color === "bg-red-50" ? "bg-red-500" : "bg-purple-500"}>
                <c.icon size={18} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Department performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Hiệu suất phòng ban</h2>
          <div className="space-y-3">
            {deptStats.map((d) => (
              <div key={d.code} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{d.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{d.manager}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{d.open}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Mở</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Charts */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Nhiệm vụ theo phòng ban</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="tasks" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="completed" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Activity feed */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Hoạt động gần đây</h2>
        <div className="space-y-3">
          {[
            { actor: "AI Chánh văn phòng", action: "Đã tạo kế hoạch dự án cross-department", time: "5 phút trước", type: "task" },
            { actor: "Chuyên viên Tuyên truyền", action: "Hoàn thành bản mẫu bài viết", time: "1 giờ trước", type: "complete" },
            { actor: "Trưởng ban Hồ sơ đối tượng", action: "Yêu cầu phê duyệt danh sách đối tượng", time: "2 giờ trước", type: "approval" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 py-2 border-b border-gray-50 dark:border-gray-800 last:border-0">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" className={item.type === "task" ? "bg-blue-100 text-blue-700" : item.type === "complete" ? "bg-green-100 text-green-700" : "bg-purple-100 text-purple-700"}>
                {item.type === "task" ? "T" : item.type === "complete" ? "✓" : "A"}
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900 dark:text-white">{item.actor}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{item.action}</p>
              </div>
              <span className="text-xs text-gray-400 dark:text-gray-500">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
