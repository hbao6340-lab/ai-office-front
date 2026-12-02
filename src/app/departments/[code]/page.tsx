"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api } from "@/lib/api";
import { Building2, Users, CheckSquare, FileText } from "lucide-react";

const deptNames: Record<string, string> = {
  doan: "Công tác Đoàn",
  "tuyen-truyen": "Công tác Tuyên truyền",
  "ho-so-doi-tuong": "Hồ sơ đối tượng",
  "hanh-chinh": "Quản lý hành chính",
};

const deptCodes: Record<string, string> = {
  doan: "DOAN",
  "tuyen-truyen": "TUYEN_TRUYEN",
  "ho-so-doi-tuong": "HO_SO_DOI_TUONG",
  "hanh-chinh": "HANH_CHINH",
};

export default function DepartmentPage() {
  const { code } = useParams();
  const [dept, setDept] = useState<any>(null);
  const [agents, setAgents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [dRes, aRes] = await Promise.all([api.get("/departments"), api.get("/agents")]);
        const all = dRes.data.data || [];
        const d = all.find((x: any) => x.code === deptCodes[code || ""]) || all[0];
        if (!cancelled) {
          setDept(d);
          setAgents((aRes.data.data || []).filter((a: any) => a.departmentId === d.id));
        }
      } catch {}
      setLoading(false);
    })();
    return () => { cancelled = true; };
  }, [code]);

  if (loading) return <div className="flex h-64 items-center justify-center">Đang tải...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <Building2 size={24} className="text-blue-600" />
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{dept?.name || deptNames[code || ""]}</h1>
      </div>
      <p className="text-gray-600 dark:text-gray-400">{dept?.code} · Mã phòng ban: {dept?.code}</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Nhân viên AI</h3>
          <div className="space-y-2">
            {agents.map((a) => (
              <div key={a.id} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-gray-400" />
                  <span className="text-sm text-gray-900 dark:text-white">{a.displayName}</span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">{a.status}</span>
              </div>
            ))}
            {agents.length === 0 && <p className="text-xs text-gray-500 dark:text-gray-400">Chưa có nhân viên</p>}
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Nhiệm vụ</h3>
          <div className="flex items-center gap-2">
            <CheckSquare size={16} className="text-gray-400" />
            <span className="text-sm text-gray-900 dark:text-white">Xem tại trang Nhiệm vụ</span>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Tài liệu</h3>
          <div className="flex items-center gap-2">
            <FileText size={16} className="text-gray-400" />
            <span className="text-sm text-gray-900 dark:text-white">Xem tại trang Tài liệu</span>
          </div>
        </div>
      </div>
    </div>
  );
}
