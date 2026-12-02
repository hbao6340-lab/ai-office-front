"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Bot, Clock, AlertCircle, CheckCircle, Loader2 } from "lucide-react";

const statusColors: Record<string, string> = {
  Idle: "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200",
  Working: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  WaitingForInput: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  WaitingForCEOApproval: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  WaitingForAnotherAgent: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300",
  Reviewing: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300",
  Completed: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  Failed: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
  Paused: "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200",
};

export default function AgentsPage() {
  const [agents, setAgents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/agents").then((r) => {
      setAgents(r.data.data || []);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="w-8 h-8 animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Nhân viên AI</h1>
          <p className="text-gray-600 dark:text-gray-400">9 nhân viên AI phân bổ vào 4 phòng ban</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((a) => (
          <div key={a.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <Bot size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{a.displayName}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{a.roleTitle}</p>
                </div>
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusColors[a.status] || statusColors.Idle}`}>
                {a.status}
              </span>
            </div>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <p><span className="font-medium text-gray-900 dark:text-white">Mã:</span> {a.agentCode}</p>
              <p><span className="font-medium text-gray-900 dark:text-white">Phòng ban:</span> {a.department?.name || "Chung"}</p>
              <p><span className="font-medium text-gray-900 dark:text-white">Mô hình:</span> {a.modelName || "Chưa cấu hình"}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
