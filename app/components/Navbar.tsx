"use client";
import { UserButton } from "@clerk/nextjs";
import { useState } from "react";
import { 
  Bell, 
  Search, 
  Settings, 
  Workflow, 
  HelpCircle,
  Menu,
  X,
  ChevronDown
} from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Dashboard");

  const navigationItems = [
    { name: "Dashboard", href: "#" },
    { name: "Projects", href: "#" },
    { name: "Team", href: "#" },
    { name: "Analytics", href: "#" }
  ];

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-zinc-950/70 border-b border-zinc-800/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand Section */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-cyan-500 shadow-md shadow-violet-500/20">
              <Workflow className="w-5 h-5 text-white animate-pulse" />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-cyan-500 opacity-0 hover:opacity-100 transition-opacity duration-300 blur-sm -z-10" />
            </div>
            <span className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-400">
              OmniFlow
            </span>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-violet-500/10 text-violet-400 border border-violet-500/20">
              Pro
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navigationItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setActiveTab(item.name)}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === item.name
                    ? "text-white bg-zinc-900/80 border border-zinc-800"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30 border border-transparent"
                }`}
              >
                {item.name}
                {activeTab === item.name && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500" />
                )}
              </a>
            ))}
          </div>

          {/* Right Side Icons & Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Search Input */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-zinc-500 group-focus-within:text-violet-400 transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Search..."
                className="block w-48 lg:w-60 pl-9 pr-8 py-1.5 bg-zinc-900/60 border border-zinc-850 rounded-lg text-sm text-zinc-300 placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500 focus:bg-zinc-950 transition-all duration-200"
              />
              <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none">
                <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-medium text-zinc-500 bg-zinc-950 border border-zinc-800 rounded">
                  ⌘K
                </kbd>
              </div>
            </div>

            {/* Notifications Icon Button */}
            <button className="relative p-2 text-zinc-400 hover:text-white bg-zinc-900/30 hover:bg-zinc-900/80 rounded-lg border border-transparent hover:border-zinc-800 transition-all duration-200">
              <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
              </span>
              <Bell className="w-5 h-5" />
            </button>

            {/* Settings Link Button */}
            <button className="p-2 text-zinc-400 hover:text-white bg-zinc-900/30 hover:bg-zinc-900/80 rounded-lg border border-transparent hover:border-zinc-800 transition-all duration-200">
              <Settings className="w-5 h-5" />
            </button>

            {/* Help / Guide */}
            <button className="p-2 text-zinc-400 hover:text-white bg-zinc-900/30 hover:bg-zinc-900/80 rounded-lg border border-transparent hover:border-zinc-800 transition-all duration-200">
              <HelpCircle className="w-5 h-5" />
            </button>

            {/* Divider */}
            <div className="h-6 w-px bg-zinc-800" />

            <UserButton  />
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button className="p-2 text-zinc-400 hover:text-white bg-zinc-900/40 rounded-lg border border-zinc-800">
              <Bell className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-zinc-400 hover:text-white bg-zinc-900/40 rounded-lg border border-zinc-800 focus:outline-none"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-zinc-850 bg-zinc-950/95 backdrop-blur-xl px-4 pt-2 pb-4 space-y-1 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="pb-3 pt-2">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-zinc-500" />
              </div>
              <input
                type="text"
                placeholder="Search workflow..."
                className="block w-full pl-9 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-300 placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500"
              />
            </div>
          </div>

          {navigationItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => {
                setActiveTab(item.name);
                setIsOpen(false);
              }}
              className={`block px-3 py-2 rounded-lg text-base font-medium transition-colors ${
                activeTab === item.name
                  ? "bg-violet-500/10 text-violet-400 border border-violet-500/20"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900"
              }`}
            >
              {item.name}
            </a>
          ))}

          <div className="pt-4 border-t border-zinc-900 flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              alt="Avatar"
              className="w-9 h-9 rounded-md object-cover"
            />
            <div>
              <div className="text-sm font-semibold text-zinc-200">Sarah Jenkins</div>
              <div className="text-xs text-zinc-500">Workspace Admin</div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}