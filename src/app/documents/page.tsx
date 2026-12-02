"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Upload, FileText, Search } from "lucide-react";

export default function DocumentsPage() {
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    api.get("/documents").then((r) => { setFiles(r.data.data || []); setLoading(false); });
  }, []);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => setFile(e.target.files?.[0] || null);

  const upload = async () => {
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    fd.append("departmentId", "d7b6ff45-4a18-4764-b955-887c781ed627");
    await api.post("/documents/upload", fd, { headers: { "Content-Type": "multipart/form-data" } });
    setFile(null);
    api.get("/documents").then((r) => setFiles(r.data.data || []));
  };

  if (loading) return <div className="flex h-64 items-center justify-center">Đang tải...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Trung tâm tài liệu</h1>
          <p className="text-gray-600 dark:text-gray-400">Quản lý hồ sơ, công văn, tài liệu phòng ban</p>
        </div>
        <div className="flex items-center gap-3">
          <input type="file" className="hidden" onChange={handleFile} />
          <button onClick={upload} disabled={!file} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm disabled:opacity-50">
            <Upload size={16} /> Tải lên
          </button>
        </div>
      </div>
      <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-700/50">
            <tr><th className="px-4 py-3 text-left text-xs font-semibold text-gray-500">Tên tệp</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-500">Loại</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-500">Kích thước</th><th className="px-4 py-3 text-right text-xs font-semibold text-gray-500">Tải xuống</th></tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {files.map((f) => (
              <tr key={f.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                <td className="px-4 py-3 text-gray-900 dark:text-white">{f.originalName}</td>
                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">{f.mimeType}</td>
                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">{(f.fileSize / 1024).toFixed(1)} KB</td>
                <td className="px-4 py-3 text-right"><a href={`${api.defaults.baseURL}/documents/${f.id}/download`} className="text-sm text-blue-600 hover:underline">Tải về</a></td>
              </tr>
            ))}
            {files.length === 0 && <tr><td colSpan={4} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">Chưa có tài liệu</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
