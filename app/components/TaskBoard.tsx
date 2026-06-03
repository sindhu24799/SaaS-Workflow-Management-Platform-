"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Trash2,
  Calendar,
  ChevronRight,
  ChevronLeft,
  X,
  Sparkles,
  Tag as TagIcon,
  Pencil,
} from "lucide-react";

import { Task } from "../page";

interface TaskBoardProps {
  tasks: Task[];
  onAddTask: (task: { title: string; description: string; status: Task["status"]; priority: Task["priority"]; tag: string }) => Promise<void>;
  onMoveTask: (taskId: string, direction: "next" | "prev") => Promise<void>;
  onDeleteTask: (taskId: string) => Promise<void>;
  onUpdateTask: (taskId: string, updates: Partial<Omit<Task, 'id' | 'assignees' | 'dueDate'>>) => Promise<void>;
}


const COLUMNS: { id: Task["status"]; title: string; color: string; bgDot: string }[] = [
  { id: "todo", title: "To Do", color: "text-indigo-400 border-indigo-500/20", bgDot: "bg-indigo-500" },
  { id: "in_progress", title: "In Progress", color: "text-amber-400 border-amber-500/20", bgDot: "bg-amber-500" },
  { id: "review", title: "Under Review", color: "text-purple-400 border-purple-500/20", bgDot: "bg-purple-500" },
  { id: "completed", title: "Completed", color: "text-emerald-400 border-emerald-500/20", bgDot: "bg-emerald-500" },
];

export default function TaskBoard({ tasks, onAddTask, onMoveTask, onDeleteTask, onUpdateTask }: TaskBoardProps) {
  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<"all" | "high" | "medium" | "low">("all");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newPriority, setNewPriority] = useState<Task["priority"]>("medium");
  const [newTag, setNewTag] = useState("Frontend");
  const [newStatus, setNewStatus] = useState<Task["status"]>("todo");

  // Move Task status
  const moveTask = async (taskId: string, direction: "next" | "prev") => {
    try {
      await onMoveTask(taskId, direction);
    } catch (err) {
      console.error("Failed to move task:", err);
    }
  };
  

  // Delete Task
  const deleteTask = async (taskId: string) => {
    try {
      await onDeleteTask(taskId);
    } catch (err) {
      console.error("Failed to delete task:", err);
    }
  };

  // Edit Task state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);

  const openEditModal = (task: Task) => {
    setEditTask(task);
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    setEditTask(null);
    setIsEditModalOpen(false);
  };

  const handleUpdateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTask) return;
    const { id, title, description, priority, tag } = editTask;
    try {
      await onUpdateTask(id, { title, description, priority, tag });
      // Reset form
      closeEditModal();
    } catch (err) {
      console.error("Failed to update task:", err);
    }
  };
  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      await onAddTask({
        title: newTitle,
        description: newDescription || "No description provided.",
        status: newStatus,
        priority: newPriority,
        tag: newTag,
      });

      // Reset Form
      setNewTitle("");
      setNewDescription("");
      setNewPriority("medium");
      setNewTag("Frontend");
      setNewStatus("todo");
      setIsModalOpen(false);
    } catch (err) {
      console.error("Failed to add task:", err);
    }
  };

  // Filter logic
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = 
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.tag.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter;

    return matchesSearch && matchesPriority;
  });

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Board Controls / Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-zinc-900/30 border border-zinc-800 p-4 rounded-2xl backdrop-blur-sm">
        
        {/* Search */}
        <div className="relative w-full md:max-w-md group">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="h-4.5 w-4.5 text-zinc-500 group-focus-within:text-violet-400 transition-colors" />
          </div>
          <input
            type="text"
            placeholder="Search tasks by title, tag, or detail..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-4 py-2 bg-zinc-950/60 border border-zinc-800 rounded-xl text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500 transition-all"
          />
        </div>

        {/* Filters and Add Buttons */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Priority filter */}
          <div className="flex items-center gap-1.5 bg-zinc-950/60 border border-zinc-800 p-1 rounded-xl">
            {(["all", "high", "medium", "low"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPriorityFilter(p)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                  priorityFilter === p
                    ? "bg-zinc-800 text-white border border-zinc-700 shadow"
                    : "text-zinc-500 hover:text-zinc-300 border border-transparent"
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Add Task Button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl text-sm font-semibold shadow-lg shadow-violet-500/10 hover:shadow-violet-500/20 active:scale-95 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        </div>
      </div>

      {/* Kanban Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {COLUMNS.map((col) => {
          const columnTasks = filteredTasks.filter((t) => t.status === col.id);

          return (
            <div
              key={col.id}
              className="flex flex-col bg-zinc-900/20 border border-zinc-900 rounded-2xl p-4 min-h-[500px]"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-zinc-900">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${col.bgDot}`} />
                  <h3 className="font-bold text-sm text-zinc-200 tracking-wide">
                    {col.title}
                  </h3>
                </div>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-zinc-900 text-zinc-400 border border-zinc-800/80">
                  {columnTasks.length}
                </span>
              </div>

              {/* Task Items */}
              <div className="flex flex-col gap-3.5 flex-1 overflow-y-auto max-h-[600px] pr-1">
                {columnTasks.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-zinc-900 rounded-xl text-zinc-600">
                    <Sparkles className="w-6 h-6 mb-2 opacity-30" />
                    <span className="text-xs font-medium">No tasks here</span>
                  </div>
                ) : (
                  columnTasks.map((task) => (
                    <div
                      key={task.id}
                      className="group relative bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-4 hover:border-zinc-700/80 hover:bg-zinc-900/90 transition-all duration-300 shadow-sm"
                    >
                      {/* Top Badges & Actions */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        {/* Tag */}
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-zinc-950 text-zinc-400 border border-zinc-800">
                          <TagIcon className="w-2.5 h-2.5" />
                          {task.tag}
                        </span>

                        {/* Priority Badge */}
                        <span
                          className={`text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                            task.priority === "high"
                              ? "bg-rose-500/10 border-rose-500/20 text-rose-400"
                              : task.priority === "medium"
                              ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
                              : "bg-blue-500/10 border-blue-500/20 text-blue-400"
                          }`}
                        >
                          {task.priority}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <h4 className="font-semibold text-sm text-zinc-100 group-hover:text-white transition-colors">
                        {task.title}
                      </h4>
                      <p className="mt-1 text-xs text-zinc-400 leading-relaxed line-clamp-2">
                        {task.description}
                      </p>

                      {/* Task Footer details */}
                      <div className="mt-4 pt-3 border-t border-zinc-850 flex items-center justify-between gap-2">
                        
                        {/* Due Date */}
                        <div className="flex items-center gap-1 text-[10px] text-zinc-500">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{task.dueDate}</span>
                        </div>

                        {/* Overlapping Assignees */}
                        <div className="flex -space-x-1.5 overflow-hidden">
                          {(task.assignees ?? []).map((as, idx) => (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              key={idx}
                              src={as.avatarUrl}
                              alt={as.name}
                              title={as.name}
                              className="inline-block h-5 w-5 rounded-full ring-2 ring-zinc-950 object-cover"
                            />
                          ))}
                        </div>
                      </div>

                      {/* Overlay Column Shift / Delete actions on hover */}
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 flex items-center gap-1.5 bg-zinc-950/90 border border-zinc-800 p-1 rounded-lg transition-opacity duration-300 shadow-md">
                        {/* Prev Column Shift */}
                        {col.id !== "todo" && (
                          <button
                            onClick={() => moveTask(task.id, "prev")}
                            className="p-1 hover:text-white text-zinc-500 hover:bg-zinc-900 rounded-md transition-colors"
                            title="Move back"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                        )}

                        <button
                        onClick={() => openEditModal(task)}
                          className="p-1 text-zinc-500 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-md transition-colors"
                          title="Edit task"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>

                        {/* Delete Task */}
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="p-1 text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-md transition-colors"
                          title="Delete task"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                        {/* Next Column Shift */}
                        {col.id !== "completed" && (
                          <button
                            onClick={() => moveTask(task.id, "next")}
                            className="p-1 hover:text-white text-zinc-500 hover:bg-zinc-900 rounded-md transition-colors"
                            title="Move forward"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Task Modal overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-6 overflow-hidden">
            
            {/* Ambient Modal Glow */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-violet-600/10 rounded-bl-full pointer-events-none blur-xl" />

            {/* Modal Header */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-violet-400 animate-spin" />
                <h3 className="text-lg font-bold text-white tracking-wide">
                  Create New Task
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 hover:text-white text-zinc-500 hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleAddTask} className="flex flex-col gap-4">
              {/* Title input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Task Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Build checkout integration"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500 placeholder-zinc-600"
                />
              </div>

              {/* Description textarea */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Task Description
                </label>
                <textarea
                  placeholder="Detail the sprint scope or requirements..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  rows={3}
                  className="px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500 placeholder-zinc-650 resize-none"
                />
              </div>

              {/* Priority & Tag grid selection */}
              <div className="grid grid-cols-2 gap-4">
                {/* Priority Selection */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    Priority
                  </label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as Task["priority"])}
                    className="px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-zinc-300 focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500"
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                  </select>
                </div>

                {/* Tag Selection */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    Tag
                  </label>
                  <select
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    className="px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-zinc-300 focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500"
                  >
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Design">Design</option>
                    <option value="DevOps">DevOps</option>
                    <option value="Marketing">Marketing</option>
                  </select>
                </div>
              </div>

              {/* Target Column Selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Initial Status
                </label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as Task["status"])}
                  className="px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-zinc-300 focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500"
                >
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="review">Under Review</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-zinc-950 hover:bg-zinc-850 text-zinc-400 hover:text-zinc-200 border border-zinc-800 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl text-sm font-semibold hover:shadow-lg hover:shadow-violet-500/10 transition-all cursor-pointer"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {isEditModalOpen && editTask && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
    <div className="bg-zinc-900 p-6 rounded-xl w-full max-w-md">
      <h2 className="text-xl font-bold text-white mb-4">
        Edit Task
      </h2>

      <input
        type="text"
        value={editTask.title}
        onChange={(e) =>
          setEditTask({
            ...editTask,
            title: e.target.value,
          })
        }
        className="w-full p-2 rounded bg-zinc-800 text-white mb-3"
      />

      <textarea
        value={editTask.description}
        onChange={(e) =>
          setEditTask({
            ...editTask,
            description: e.target.value,
          })
        }
        className="w-full p-2 rounded bg-zinc-800 text-white mb-3"
      />

      <div className="flex justify-end gap-2">
        <button
          onClick={closeEditModal}
          className="px-4 py-2 bg-zinc-700 rounded"
        >
          Cancel
        </button>

        <button
          onClick={(e) => handleUpdateTask(e as any)}
          className="px-4 py-2 bg-violet-600 rounded"
        >
          Save
        </button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}