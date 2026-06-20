import React, { useState } from "react";
import { Plus, MessageSquare, Star, Database, Settings } from "lucide-react";

export interface QueryItem {
  id: string;
  question: string;
  generated_sql: string;
  database_name: string;
  row_count: number;
  execution_time_ms: number;
  is_saved: boolean;
  saved_name?: string;
  created_at: string;
}

interface SidebarProps {
  isConnected: boolean;
  onNewQuery: () => void;
  history: QueryItem[];
  savedQueries: QueryItem[];
  activeQueryId: string | null;
  onSelectQuery: (query: QueryItem) => void;
  onSaveQuery: (id: string, name: string) => Promise<void>;
  onUnsaveQuery: (id: string) => Promise<void>;
}

function formatRelativeTime(dateString: string): string {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHrs = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHrs / 24);

    if (diffMins < 1) return "now";
    if (diffMins < 60) return `${diffMins}m`;
    if (diffHrs < 24) return `${diffHrs}h`;
    return `${diffDays}d`;
  } catch (err) {
    return "";
  }
}

export default function Sidebar({
  isConnected,
  onNewQuery,
  history,
  savedQueries,
  activeQueryId,
  onSelectQuery,
  onSaveQuery,
  onUnsaveQuery,
}: SidebarProps) {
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
            {history.length === 0 ? (
              <p className="text-xs text-gray-400 font-bold px-3.5 py-2 font-mono">No history yet</p>
            ) : (
              history.map((item) => {
                const isActive = item.id === activeQueryId;
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      onSelectQuery(item);
                      setIsMobileOpen(false);
                    }}
                    className={`nav-link group relative pr-10 ${isActive ? "active" : ""}`}
                  >
                    <MessageSquare className="w-4 h-4 flex-shrink-0 text-black" />
                    <span className="truncate flex-1 text-black text-xs font-mono">{item.question}</span>
                    <span className={`text-[0.68rem] font-bold px-1.5 py-0.5 rounded-full border border-black flex-shrink-0 absolute right-2.5 top-1/2 -translate-y-1/2 group-hover:hidden ${
                      isActive ? "bg-white text-black" : "text-gray-500 bg-white"
                    }`}>
                      {formatRelativeTime(item.created_at)}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (item.is_saved) {
                          onUnsaveQuery(item.id);
                        } else {
                          const name = window.prompt("Name this query:", item.question);
                          if (name) {
                            onSaveQuery(item.id, name);
                          }
                        }
                      }}
                      className="hidden group-hover:flex items-center justify-center p-1 absolute right-2 top-1/2 -translate-y-1/2 hover:scale-110 transition-transform bg-white border border-black rounded-md"
                      title={item.is_saved ? "Remove bookmark" : "Save query"}
                    >
                      <Star
                        className={`w-3 h-3 stroke-black stroke-2 ${
                          item.is_saved ? "fill-[#fef08a] text-[#fef08a]" : "text-gray-400 fill-transparent"
                        }`}
                      />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          <div className="nav-section-title text-black">Saved Queries</div>
          <div className="space-y-2">
            {savedQueries.length === 0 ? (
              <p className="text-xs text-gray-400 font-bold px-3.5 py-2 font-mono">No saved queries</p>
            ) : (
              savedQueries.map((item) => {
                const isActive = item.id === activeQueryId;
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      onSelectQuery(item);
                      setIsMobileOpen(false);
                    }}
                    className={`nav-link group relative pr-10 ${isActive ? "active" : ""}`}
                  >
                    <Star className="w-4 h-4 flex-shrink-0 text-[#fef08a] fill-[#fef08a] stroke-black stroke-2" />
                    <span className="truncate flex-1 text-black text-xs font-mono">
                      {item.saved_name || item.question}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onUnsaveQuery(item.id);
                      }}
                      className="hidden group-hover:flex items-center justify-center p-1 absolute right-2 top-1/2 -translate-y-1/2 hover:scale-110 transition-transform bg-white border border-black rounded-md"
                      title="Remove bookmark"
                    >
                      <span className="text-[10px] font-bold text-red-500">✕</span>
                    </button>
                  </div>
                );
              })
            )}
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
