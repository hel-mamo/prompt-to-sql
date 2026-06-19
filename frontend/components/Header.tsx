import React, { useState } from "react";
import { Menu, Database, ChevronDown, Eye, Moon, Sun } from "lucide-react";

interface HeaderProps {
  isConnected: boolean;
  dbName: string;
}

export default function Header({ isConnected, dbName }: HeaderProps) {
  const [isDark, setIsDark] = useState(false);
  const [showDbSelector, setShowDbSelector] = useState(false);

  const toggleTheme = () => {
    const html = document.documentElement;
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    setIsDark(next === "dark");
  };

  return (
    <header className="h-16 flex items-center justify-between px-4 sm:px-6 border-b-2 border-black bg-card flex-shrink-0 gap-3 relative z-30">
      <div className="flex items-center gap-3 min-w-0">
        <button className="btn-icon lg:hidden">
          <Menu className="w-5 h-5" />
        </button>

        <div className="relative">
          <button
            onClick={() => setShowDbSelector(!showDbSelector)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border-2 border-black bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_rgba(0,0,0,1)] active:translate-y-0 active:shadow-[1px_1px_0px_rgba(0,0,0,1)] transition-all font-mono text-sm font-bold text-black"
          >
            <Database className="w-4 h-4 text-black" />
            <span className="text-xs sm:text-sm">{isConnected ? dbName || "Connected" : "No database"}</span>
            <ChevronDown className="w-3.5 h-3.5 text-black" />
          </button>

          {showDbSelector && (
            <div className="absolute top-[110%] left-0 w-56 card p-1.5 z-50 bg-white">
              <div className="px-2.5 py-1.5 text-xs font-mono text-black font-bold rounded-md hover:bg-teal cursor-pointer border border-transparent hover:border-black transition-all">
                production_db
              </div>
              <div className="px-2.5 py-1.5 text-xs font-mono text-gray-500 font-bold rounded-md hover:bg-teal cursor-pointer border border-transparent hover:border-black transition-all">
                staging_db
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
        <span
          className={`pill hidden sm:inline-flex ${
            isConnected ? "pill-success" : "pill-danger"
          }`}
        >
          <span className="pill-dot" /> {isConnected ? "Connected" : "Disconnected"}
        </span>

        <button
          onClick={toggleTheme}
          className="switch-track"
          aria-label="Toggle dark mode"
        >
          <span className="switch-thumb" />
        </button>

        <div className="w-[2px] h-6 bg-black hidden sm:block" />

        <div className="flex items-center gap-2 pl-1">
          <div
            className="w-9 h-9 rounded-full border-2 border-black flex items-center justify-center text-xs font-extrabold flex-shrink-0 bg-[#fef08a] shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black"
            title="User Profile"
          >
            QM
          </div>
          <ChevronDown className="w-4 h-4 text-black cursor-pointer hover:translate-y-[1px] transition-transform" />
        </div>
      </div>
    </header>
  );
}
