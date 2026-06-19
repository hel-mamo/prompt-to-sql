import React, { useState } from "react";
import { Plus, MessageSquare, Star, Database, Settings } from "lucide-react";

interface SidebarProps {
  isConnected: boolean;
  onNewQuery: () => void;
}

export default function Sidebar({ isConnected, onNewQuery }: SidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Backdrop */}
      <div
        id="sidebar-backdrop"
        className="fixed inset-0 bg-black/50 z-30 hidden lg:hidden"
        onClick={() => setIsMobileOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={`fixed lg:static z-40 inset-y-0 left-0 w-[260px] transition-transform duration-200 flex flex-col border-r-2 border-black bg-card ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Header */}
        <div className="h-16 flex items-center gap-2.5 px-5 border-b-2 border-black flex-shrink-0">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 border-2 border-black bg-[#a1a8f7] shadow-[2px_2px_0px_rgba(0,0,0,1)]">
            <Database className="w-4 h-4 text-black" />
          </div>
          <span className="font-display font-extrabold text-[1.1rem] tracking-tight text-black">QueryMind</span>
          <span className="badge badge-amber text-[0.7rem] ml-1">AI</span>
        </div>

        {/* New Query Button */}
        <div className="px-3.5 pt-4">
          <button
            onClick={() => {
              onNewQuery();
              setIsMobileOpen(false);
            }}
            className="btn btn-primary w-full justify-center btn-neo-green font-bold text-black"
          >
            <Plus className="w-4 h-4 text-black" /> New Query
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3.5 pb-4">
          <div className="nav-section-title text-black">Query History</div>
          <div className="space-y-2">
            <a href="#" className="nav-link active">
              <MessageSquare className="w-4 h-4 flex-shrink-0 text-black" />
              <span className="truncate flex-1 text-black">Top customers by revenue</span>
              <span className="text-[0.68rem] text-black font-bold bg-[#ffffff] border border-black px-1.5 py-0.5 rounded-full flex-shrink-0">2m</span>
            </a>
            <a href="#" className="nav-link">
              <MessageSquare className="w-4 h-4 flex-shrink-0 text-black" />
              <span className="truncate flex-1 text-black">Monthly sales trend</span>
              <span className="text-[0.68rem] text-gray-500 font-bold flex-shrink-0">1h</span>
            </a>
          </div>

          <div className="nav-section-title text-black">Saved Queries</div>
          <div className="space-y-2">
            <a href="#" className="nav-link">
              <Star className="w-4 h-4 flex-shrink-0 text-[#fef08a] fill-[#fef08a] stroke-black stroke-2" />
              <span className="truncate flex-1 text-black">Weekly revenue digest</span>
            </a>
          </div>

          <div className="nav-section-title text-black">Database Connections</div>
          <div className="space-y-2">
            <a href="#" className="nav-link">
              <span
                className="pill-dot flex-shrink-0 border-2 border-black"
                style={{ background: isConnected ? "#22c55e" : "#ef4444" }}
              />
              <span className="truncate flex-1 text-black font-bold">Production DB</span>
            </a>
          </div>
        </nav>

        {/* Settings */}
        <div className="px-3.5 py-3.5 border-t-2 border-black flex-shrink-0">
          <a href="#" className="nav-link">
            <Settings className="w-4 h-4 text-black" />
            <span className="text-black font-bold">Settings</span>
          </a>
        </div>
      </aside>
    </>
  );
}
