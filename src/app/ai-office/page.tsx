"use client";

import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import { Send, Loader2, Bot } from "lucide-react";

export default function AIOfficePage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; text: string }[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/agents").then((r) => {
      const agents = (r.data.data || []).length;
      setMessages([
        { role: "assistant", text: `Chào Giám đốc. Hệ thống Văn phòng AI đã sẵn sàng với ${agents} nhân viên AI trong 4 phòng ban. Bạn có thể yêu cầu, ví dụ: "Chuẩn bị báo cáo tháng cho tất cả các phòng ban".` },
      ]);
    });
  }, []);

  const send = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages([...messages, { role: "user", text: userMsg }]);
    setInput("");
    setLoading(true);
    try {
      // Parse intent: create a task
      const res = await api.post("/tasks", {
        title: `Yêu cầu của CEO: ${userMsg}`,
        description: userMsg,
        departmentId: "d7b6ff45-4a18-4764-b955-887c781ed627",
        priority: "High",
      });
      const task = res.data.data;
      setMessages([
        ...messages,
        { role: "user", text: userMsg },
        { role: "assistant", text: `Đã nhận yêu cầu. Tôi đã tạo nhiệm vụ "${task.title}" (ID: ${task.id}) và giao cho phòng ban liên quan. Bạn có thể theo dõi tiến độ tại trang Nhiệm vụ.` },
      ]);
    } catch (err: any) {
      setMessages([...messages, { role: "assistant", text: `Không thể thực hiện: ${err.response?.data?.message || err.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <Bot size={18} className="text-blue-600" />
        <span className="font-semibold text-gray-900 dark:text-white">Trung tâm lệnh AI</span>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] p-3 rounded-2xl ${
              m.role === "user" ? "bg-blue-600 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3 justify-start"><div className="max-w-[80%] p-3 rounded-2xl bg-gray-100 dark:bg-gray-700"><Loader2 className="w-4 h-4 animate-spin" /> Đang xử lý...</div></div>
        )}
      </div>
      <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700">
        <div className="flex gap-2">
          <input
            className="flex-1 pl-4 h-11 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Nhập lệnh của Giám đốc..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
          />
          <button onClick={send} disabled={loading} className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-xl disabled:opacity-60 flex items-center gap-2">
            <Send size={18} /> Gửi
          </button>
        </div>
      </div>
    </div>
  );
}
