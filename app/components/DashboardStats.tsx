"use client";

import { 
  Layers, 
  CheckCircle2, 
  Clock, 
  Zap, 
  ArrowUpRight 
} from "lucide-react";
import { Task } from "../page";

interface DashboardStatsProps {
  tasks: Task[];
}

export default function DashboardStats({ tasks }: DashboardStatsProps) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  const activeTasks = tasks.filter((t) => t.status === "in_progress" || t.status === "review").length;
  const pendingTasks = tasks.filter((t) => t.status === "todo").length;

  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const stats = [
    {
      name: "Total Tasks",
      value: totalTasks,
      icon: Layers,
      color: "from-violet-600 to-indigo-600",
      glowColor: "group-hover:border-violet-500/50",
      bgGlow: "bg-violet-500/10 text-violet-400",
      description: "OmniFlow sprint task volume",
      badgeText: "Current Sprint",
    },
    {
      name: "Completed Tasks",
      value: completedTasks,
      icon: CheckCircle2,
      color: "from-emerald-600 to-teal-500",
      glowColor: "group-hover:border-emerald-500/50",
      bgGlow: "bg-emerald-500/10 text-emerald-400",
      description: `${completionRate}% global completion rate`,
      badgeText: `${completionRate}% Done`,
    },
    {
      name: "Active In-Flight",
      value: activeTasks,
      icon: Zap,
      color: "from-blue-600 to-cyan-500",
      glowColor: "group-hover:border-blue-500/50",
      bgGlow: "bg-blue-500/10 text-blue-400",
      description: "Currently in progress or review",
      badgeText: "High Velocity",
    },
    {
      name: "Pending Backlog",
      value: pendingTasks,
      icon: Clock,
      color: "from-amber-600 to-orange-500",
      glowColor: "group-hover:border-amber-500/50",
      bgGlow: "bg-amber-500/10 text-amber-400",
      description: "Awaiting engineer assignment",
      badgeText: "To Do",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {stats.map((stat, idx) => {
        const IconComponent = stat.icon;
        return (
          <div
            key={idx}
            className={`group relative overflow-hidden bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-5 hover:bg-zinc-900/70 hover:-translate-y-1 transition-all duration-300 ${stat.glowColor}`}
          >
            {/* Ambient Background Gradient for Hover */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none" />

            {/* Glowing Accent Ring */}
            <div className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                {stat.name}
              </span>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                idx === 1 ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" :
                idx === 2 ? "bg-blue-500/10 border-blue-500/20 text-blue-400" :
                idx === 3 ? "bg-amber-500/10 border-amber-500/20 text-amber-400" :
                "bg-violet-500/10 border-violet-500/20 text-violet-400"
              }`}>
                {stat.badgeText}
              </span>
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-4xl font-extrabold tracking-tight text-white">
                {stat.value}
              </span>
              <div className={`p-2.5 rounded-xl ${stat.bgGlow} shadow-inner`}>
                <IconComponent className="w-5 h-5 animate-pulse" />
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-zinc-400">
              <span className="truncate max-w-[180px]">{stat.description}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:text-zinc-200 transition-all duration-300 translate-x-1 -translate-y-1" />
            </div>
          </div>
        );
      })}
    </div>
  );
}