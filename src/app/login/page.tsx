"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { Lock, Building2 } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [mode, setMode] = useState<"setup" | "login">("login");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/auth/login", { username, password });
      localStorage.setItem("aivo_token", res.data.data.accessToken);
      localStorage.setItem("aivo_refresh", res.data.data.refreshToken);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Sai tên đăng nhập hoặc mật khẩu");
    } finally {
      setLoading(false);
    }
  };

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.post("/auth/setup/ceo", {
        email,
        username,
        password,
        fullName: "Giám đốc",
        setupToken: "dev-setup-token",
      });
      setMode("login");
    } catch (err: any) {
      setError(err.response?.data?.message || "Khởi tạo thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-md p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="mb-8 flex items-center gap-2">
          <Building2 size={32} className="text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Văn phòng AI</h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
          Hệ thống quản trị đa tác nhân AI. Đăng nhập với tư cách Giám đốc.
        </p>
        {mode === "login" ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Tên đăng nhập</label>
              <input
                className="w-full pl-9 pr-4 h-10 rounded border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Mật khẩu</label>
              <input
                className="w-full pl-9 pr-4 h-10 rounded border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button
              className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white rounded font-semibold disabled:opacity-60"
              disabled={loading}
            >
              {loading ? "Đang đăng nhập..." : "Đăng nhập"}
            </button>
            {error && <div className="text-sm text-red-600 dark:text-red-400">{error}</div>}
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-4">
              Chưa có tài khoản?{" "}
              <button onClick={() => setMode("setup")} className="text-blue-600 hover:underline">
                Khởi tạo tài khoản Giám đốc
              </button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleSetup} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
              <input className="w-full pl-4 h-10 rounded border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Tên đăng nhập</label>
              <input className="w-full pl-4 h-10 rounded border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" value={username} onChange={(e) => setUsername(e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Mật khẩu</label>
              <input className="w-full pl-4 h-10 rounded border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <button className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white rounded font-semibold disabled:opacity-60" disabled={loading}>
              {loading ? "Đang khởi tạo..." : "Khởi tạo tài khoản Giám đốc"}
            </button>
            {error && <div className="text-sm text-red-600 dark:text-red-400">{error}</div>}
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-4">
              Đã có tài khoản?{" "}
              <button onClick={() => setMode("login")} className="text-blue-600 hover:underline">
                Đăng nhập
              </button>
            </p>
          </form>
        )}
        <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-8">
          Mã thiết lập mặc định: dev-setup-token
        </p>
      </div>
    </div>
  );
}
