"use client";

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import DashboardStats from "./components/DashboardStats";
import TaskBoard from "./components/TaskBoard";



export interface Task {
  id: string;
  title: string;
  description: string;
  status: "todo" | "in_progress" | "review" | "completed";
  priority: "high" | "medium" | "low";
  tag: string;
  dueDate: string;
  assignees: { name: string; avatarUrl: string }[];
}

const COLUMNS: Task["status"][] = ["todo", "in_progress", "review", "completed"];

export default function Home() {

 
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  

  // Fetch all tasks on mount
  useEffect(() => {
    async function loadTasks() {
      try {
        const response = await fetch("/api/tasks");
        if (response.ok) {
          const data = await response.json();
          setTasks(data);
        } else {
          console.error("Failed to load tasks");
        }
      } catch (err) {
        console.error("Error fetching tasks:", err);
      } finally {
        setLoading(false);
      }
    }
    loadTasks();
  }, []);

  // API handler to add a new task
  const handleAddTask = async (taskData: {
    title: string;
    description: string;
    status: Task["status"];
    priority: Task["priority"];
    tag: string;
  }) => {
    const defaultAssignees = [
      { 
        name: "Sarah", 
        avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
      }
    ];

    const payload = {
      ...taskData,
      id: `task-${Date.now()}`,
      dueDate: `Jun ${Math.floor(Math.random() * 20) + 10}`,
      assignees: defaultAssignees,
    };

    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const createdTask = await response.json();
        setTasks((prev) => [...prev, createdTask]);
      } else {
        console.error("Failed to create task in database");
      }
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  // API handler to move task columns
  const handleMoveTask = async (taskId: string, direction: "next" | "prev") => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;

    const currentIdx = COLUMNS.indexOf(task.status);
    let nextIdx = currentIdx;

    if (direction === "next" && currentIdx < COLUMNS.length - 1) {
      nextIdx = currentIdx + 1;
    } else if (direction === "prev" && currentIdx > 0) {
      nextIdx = currentIdx - 1;
    }

    if (nextIdx === currentIdx) return;
    const newStatus = COLUMNS[nextIdx];

    // Optimistic Update
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );

    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) {
        // Rollback state on error
        console.error("Failed to move task on server");
        setTasks((prev) =>
          prev.map((t) => (t.id === taskId ? { ...t, status: task.status } : t))
        );
      }
    } catch (err) {
      console.error("Error moving task:", err);
      // Rollback state on error
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, status: task.status } : t))
      );
    }
  };

  // API handler to delete a task
  const handleDeleteTask = async (taskId: string) => {
    const oldTasks = [...tasks];
    
    // Optimistic Update
    setTasks((prev) => prev.filter((t) => t.id !== taskId));

    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        console.error("Failed to delete task on server");
        setTasks(oldTasks);
      }
    } catch (err) {
      console.error("Error deleting task:", err);
      setTasks(oldTasks);
    }
  };
  // API handler to update a task
  const handleUpdateTask = async (taskId: string, updates: Partial<Omit<Task, 'id' | 'assignees' | 'dueDate'>>) => {
    const oldTasks = [...tasks];
    // Optimistic update
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, ...updates } : t))
    );
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (!response.ok) {
        console.error("Failed to update task on server");
        setTasks(oldTasks);
      }
    } catch (err) {
      console.error("Error updating task:", err);
      setTasks(oldTasks);
    }
  };

  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100 flex flex-col selection:bg-violet-500 selection:text-white overflow-x-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-[500px] glow-ambient pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] glow-teal pointer-events-none" />

      {/* Navigation */}
      <Navbar />

      {/* Main Container */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-zinc-50 via-zinc-200 to-zinc-400">
              Workspace Dashboard
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Manage your sprints, coordinate features, and monitor team performance in real-time.
            </p>
          </div>
          {loading && (
            <div className="flex items-center gap-2 text-zinc-500 text-xs">
              <span className="w-2 h-2 rounded-full bg-violet-500 animate-ping" />
              Syncing with database...
            </div>
          )}
        </div>

        {/* Dashboard Statistics Widget */}
        <DashboardStats tasks={tasks} />

        {/* Kanban Task Board */}
        <TaskBoard
          tasks={tasks}
          onAddTask={handleAddTask}
          onMoveTask={handleMoveTask}
          onDeleteTask={handleDeleteTask}
          onUpdateTask={handleUpdateTask}
        />
      </main>
    </div>
  );
}