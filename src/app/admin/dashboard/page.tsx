"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FiHome,
  FiFolder,
  FiCode,
  FiMessageSquare,
  FiEye,
  FiPlus,
  FiTrendingUp,
  FiClock,
} from "react-icons/fi";

interface Stats {
  projects: number;
  skills: number;
  messages: number;
  unreadMessages: number;
}

export default function DashboardHome() {
  const [stats, setStats] = useState<Stats>({
    projects: 0,
    skills: 0,
    messages: 0,
    unreadMessages: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        setLoading(false);
        return;
      }
      const headers = { Authorization: `Bearer ${token}` };

      const [projectsRes, skillsRes, messagesRes] = await Promise.all([
        fetch("/api/admin/projects", { headers }).catch(() => ({
          json: () => ({ data: [] }),
        })),
        fetch("/api/admin/skills", { headers }).catch(() => ({
          json: () => ({ data: [] }),
        })),
        fetch("/api/admin/contact", { headers }).catch(() => ({
          json: () => ({ data: [] }),
        })),
      ]);

      const projectsData = await projectsRes.json();
      const skillsData = await skillsRes.json();
      const messagesData = await messagesRes.json();

      const totalSkills =
        skillsData.data?.reduce(
          (acc: number, cat: { skills?: unknown[] }) =>
            acc + (cat.skills?.length || 0),
          0,
        ) || 0;

      const unreadMessages =
        messagesData.data?.filter((m: { is_read: boolean }) => !m.is_read)
          .length || 0;

      setStats({
        projects: projectsData.data?.length || 0,
        skills: totalSkills,
        messages: messagesData.data?.length || 0,
        unreadMessages,
      });
    } catch (error) {
      console.error("Error fetching stats:", error);

      setStats({
        projects: 0,
        skills: 0,
        messages: 0,
        unreadMessages: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      name: "Total Projects",
      value: stats.projects,
      icon: FiFolder,
      href: "/admin/dashboard/projects",
      gradient: "from-blue-500 to-cyan-500",
      shadowColor: "shadow-blue-500/25",
    },
    {
      name: "Skills",
      value: stats.skills,
      icon: FiCode,
      href: "/admin/dashboard/skills",
      gradient: "from-emerald-500 to-teal-500",
      shadowColor: "shadow-emerald-500/25",
    },
    {
      name: "Messages",
      value: stats.messages,
      icon: FiMessageSquare,
      href: "/admin/dashboard/messages",
      gradient: "from-violet-500 to-purple-500",
      shadowColor: "shadow-violet-500/25",
    },
    {
      name: "Unread",
      value: stats.unreadMessages,
      icon: FiEye,
      href: "/admin/dashboard/messages",
      gradient: "from-orange-500 to-amber-500",
      shadowColor: "shadow-orange-500/25",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <FiTrendingUp className="text-indigo-600" size={20} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-zinc-400 mb-2">
          <FiHome size={16} />
          <span>/ Dashboard</span>
        </div>
        <h1 className="text-4xl font-bold bg-black bg-clip-text text-transparent">
          Welcome Back
        </h1>
        <p className="text-slate-600 dark:text-zinc-400 mt-2">
          Manage your portfolio content and view statistics
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card, index) => (
          <Link
            key={card.name}
            href={card.href}
            className="group bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-6 hover:shadow-xl hover:border-indigo-200 dark:hover:border-indigo-800 transition-all duration-300"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-zinc-400">
                  {card.name}
                </p>
                <p className="text-4xl font-bold text-slate-900 dark:text-white mt-2">
                  {card.value}
                </p>
              </div>
              <div
                className={`w-14 h-14 rounded-2xl bg-linear-to-br ${card.gradient} p-0.5 shadow-lg ${card.shadowColor}`}
              >
                <div className="w-full h-full bg-white dark:bg-zinc-900 rounded-2xl flex items-center justify-center">
                  <card.icon
                    className={`text-transparent bg-linear-to-br ${card.gradient} bg-clip-text`}
                    size={26}
                  />
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-slate-500 dark:text-zinc-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              <span>View details</span>
              <FiTrendingUp
                className="ml-2 transform group-hover:translate-x-1 transition-transform"
                size={14}
              />
            </div>
          </Link>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-6 lg:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <FiPlus className="text-white" size={20} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Quick Actions
            </h2>
            <p className="text-sm text-slate-500 dark:text-zinc-400">
              Frequently used operations
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/admin/dashboard/projects"
            className="group flex items-center gap-4 p-5 bg-linear-to-br from-slate-50 to-slate-100 dark:from-zinc-800 dark:to-zinc-800/50 rounded-xl hover:from-blue-50 hover:to-blue-100 dark:hover:from-blue-900/20 dark:hover:to-blue-900/10 hover:shadow-md transition-all duration-200"
          >
            <div className="w-12 h-12 rounded-xl bg-linear-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:scale-110 transition-transform">
              <FiPlus className="text-white" size={22} />
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">
                Add Project
              </p>
              <p className="text-sm text-slate-500 dark:text-zinc-400">
                Create a new project
              </p>
            </div>
          </Link>

          <Link
            href="/admin/dashboard/messages"
            className="group flex items-center gap-4 p-5 bg-linear-to-br from-slate-50 to-slate-100 dark:from-zinc-800 dark:to-zinc-800/50 rounded-xl hover:from-violet-50 hover:to-violet-100 dark:hover:from-violet-900/20 dark:hover:to-violet-900/10 hover:shadow-md transition-all duration-200"
          >
            <div className="w-12 h-12 rounded-xl bg-linear-to-br from-violet-500 to-purple-500 flex items-center justify-center shadow-lg shadow-violet-500/25 group-hover:scale-110 transition-transform">
              <FiMessageSquare className="text-white" size={22} />
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">
                View Messages
              </p>
              <p className="text-sm text-slate-500 dark:text-zinc-400">
                {stats.unreadMessages > 0
                  ? `${stats.unreadMessages} unread messages`
                  : "No new messages"}
              </p>
            </div>
          </Link>

          <Link
            href="/"
            target="_blank"
            className="group flex items-center gap-4 p-5 bg-linear-to-br from-slate-50 to-slate-100 dark:from-zinc-800 dark:to-zinc-800/50 rounded-xl hover:from-emerald-50 hover:to-emerald-100 dark:hover:from-emerald-900/20 dark:hover:to-emerald-900/10 hover:shadow-md transition-all duration-200"
          >
            <div className="w-12 h-12 rounded-xl bg-linear-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/25 group-hover:scale-110 transition-transform">
              <FiEye className="text-white" size={22} />
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">
                View Site
              </p>
              <p className="text-sm text-slate-500 dark:text-zinc-400">
                Open your portfolio
              </p>
            </div>
          </Link>
        </div>
      </div>

      <div className="mt-8 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-6 lg:p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-500/25">
              <FiClock className="text-white" size={20} />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                Overview
              </h2>
              <p className="text-sm text-slate-500 dark:text-zinc-400">
                Your portfolio at a glance
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 bg-linear-to-br from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/10 rounded-xl border border-green-200 dark:border-green-800/30">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
              <span className="font-medium text-green-800 dark:text-green-300">
                Portfolio Status
              </span>
            </div>
            <p className="text-2xl font-bold text-green-700 dark:text-green-400">
              Active
            </p>
            <p className="text-sm text-green-600 dark:text-green-500 mt-1">
              Your portfolio is live
            </p>
          </div>

          <div className="p-5 bg-linear-to-br from-blue-50 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/10 rounded-xl border border-blue-200 dark:border-blue-800/30">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="font-medium text-blue-800 dark:text-blue-300">
                Content
              </span>
            </div>
            <p className="text-2xl font-bold text-blue-700 dark:text-blue-400">
              {stats.projects + stats.skills}
            </p>
            <p className="text-sm text-blue-600 dark:text-blue-500 mt-1">
              Total items
            </p>
          </div>

          <div className="p-5 bg-linear-to-br from-violet-50 to-purple-100 dark:from-violet-900/20 dark:to-purple-900/10 rounded-xl border border-violet-200 dark:border-violet-800/30">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full bg-violet-500"></div>
              <span className="font-medium text-violet-800 dark:text-violet-300">
                Engagement
              </span>
            </div>
            <p className="text-2xl font-bold text-violet-700 dark:text-violet-400">
              {stats.messages}
            </p>
            <p className="text-sm text-violet-600 dark:text-violet-500 mt-1">
              Total messages
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
