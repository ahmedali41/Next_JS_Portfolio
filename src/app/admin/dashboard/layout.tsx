"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  FiHome,
  FiFolder,
  FiCode,
  FiMessageSquare,
  FiUser,
  FiLogOut,
  FiMenu,
  FiX,
  FiEye,
} from "react-icons/fi";
import { useState } from "react";

const navItems = [
  { name: "Dashboard", href: "/admin/dashboard", icon: FiHome },
  { name: "Projects", href: "/admin/dashboard/projects", icon: FiFolder },
  { name: "Skills", href: "/admin/dashboard/skills", icon: FiCode },
  {
    name: "Messages",
    href: "/admin/dashboard/messages",
    icon: FiMessageSquare,
  },
  { name: "About", href: "/admin/dashboard/about", icon: FiUser },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/admin/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    router.push("/admin/login");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 dark:from-zinc-950 dark:to-zinc-900">
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2.5 bg-linear-to-r from-indigo-600 to-violet-600 text-white rounded-xl shadow-lg hover:from-indigo-700 hover:to-violet-700 transition-all"
        >
          {sidebarOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 bg-white dark:bg-zinc-900 shadow-2xl transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-slate-200 dark:border-zinc-800  bg-black">
            <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
            <p className="text-sm text-white/80 mt-1">Portfolio Management</p>
          </div>

          <nav className="flex-1 p-4 space-y-1.5">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-black text-white shadow-lg shadow-black-500/25"
                      : "text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <item.icon size={20} />
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-slate-200 dark:border-zinc-800">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-3 px-4 py-3.5 w-full text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 hover:text-slate-900 dark:hover:text-white rounded-xl transition-all"
            >
              <FiEye size={20} />
              <span className="font-medium">View Site</span>
            </Link>
          </div>

          <div className="p-4 border-t border-slate-200 dark:border-zinc-800">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3.5 w-full text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"
            >
              <FiLogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      <main className="lg:ml-72 min-h-screen p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
