"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Shield, Clock, FileText, CheckCircle } from "lucide-react";

export default function ApprovalsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/approvals").then((r) => { setItems(r.data.data || []); setLoading(false); });
  }, []);

  const decide = (id: string, decision: string) => {
    if (!confirm(decision === "Approved" ? "Phê duyệt yêu cầu này?" : decision === "Rejected" ? "Từ chối yêu cầu này?" : "Yêu cầu sửa lại?")) return;
    api.post(`/approvals/${id}/${decision === "RevisionRequested" ? "request-revision" : decision.toLowerCase()}`, {}).then(() => {
      setItems(items.filter((i) => i.id !== id));
    });
  };

  if (loading) return <div className="flex h-64 items-center justify-center">Đang tải...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Trung tâm phê duyệt</h1>
          <p className="text-gray-600 dark:text-gray-400">Giám đốc duyệt các hành động có ảnh hưởng cao</p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div className="flex items-center gap-2 mb-3"><Shield size={20} className="text-blue-600" /><span className="font-semibold text-gray-900 dark:text-white">Chờ duyệt</span></div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{items.filter((i) => i.status === "Pending").length}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div className="flex items-center gap-2 mb-3"><CheckCircle size={20} className="text-green-600" /><span className="font-semibold text-gray-900 dark:text-white">Đã duyệt</span></div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{items.filter((i) => i.status === "Approved").length}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div className="flex items-center gap-2 mb-3"><FileText size={20} className="text-purple-600" /><span className="font-semibold text-gray-900 dark:text-white">Yêu cầu sửa</span></div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{items.filter((i) => i.status === "RevisionRequested").length}</p>
        </div>
      </div>
      <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-700/50">
            <tr><th className="px-4 py-3 text-left text-xs font-semibold text-gray-500">Tiêu đề</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-500">Người yêu cầu</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-500">Mức rủi ro</th><th className="px-4 py-3 text-right text-xs font-semibold text-gray-500">Hành động</th></tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {items.map((i) => (
              <tr key={i.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                <td className="px-4 py-3">{i.title}</td>
                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">{i.requesterAgent?.displayName || i.requesterUser?.email}</td>
                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">{i.riskLevel}</td>
                <td className="px-4 py-3 text-right">
                  {i.status === "Pending" && (
                    <div className="flex gap-1">
                      <button onClick={() => decide(i.id, "Approved")} className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700">Duyệt</button>
                      <button onClick={() => decide(i.id, "Rejected")} className="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700">Từ chối</button>
                      <button onClick={() => decide(i.id, "RevisionRequested")} className="px-3 py-1 bg-amber-600 text-white text-xs rounded hover:bg-amber-700">Sửa</button>
                    </div>
                  )}
                  {i.status !== "Pending" && <span className="text-xs font-medium">{i.status === "Approved" ? "Đã duyệt" : i.status === "Rejected" ? "Từ chối" : "Yêu cầu sửa"}</span>}
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={4} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">Không có yêu cầu phê duyệt</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
