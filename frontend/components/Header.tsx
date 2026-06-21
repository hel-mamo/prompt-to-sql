"use client";

import React, { useState, useRef, useEffect } from "react";
import { Menu, Database, ChevronDown, LogOut, User } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { useLanguage } from "@/lib/LanguageContext";
import Image from "next/image";

interface HeaderProps {
  isConnected: boolean;
  dbName: string;
  setIsSidebarOpen: (open: boolean) => void;
}

export default function Header({ isConnected, dbName, setIsSidebarOpen }: HeaderProps) {
  const { t, isRTL, lang } = useLanguage();
  const { data: session } = useSession();
  const [showDbSelector, setShowDbSelector] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close user menu on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const userInitials = session?.user?.name
    ? session.user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "QM";

  const handleSignOut = () => {
    setShowUserMenu(false);
    signOut({ callbackUrl: "/login" });
  };

  return (
    <header
      className="h-16 flex items-center justify-between px-4 sm:px-6 border-b-2 border-black bg-card flex-shrink-0 gap-3 relative z-30"
      dir={isRTL ? "rtl" : "ltr"}
      style={{ fontFamily: isRTL ? "'Noto Sans Arabic', sans-serif" : undefined }}
    >
      {/* Left side */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          className="btn-icon lg:hidden"
          onClick={() => setIsSidebarOpen(true)}
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* DB Selector */}
        <div className="relative">
          <button
            onClick={() => setShowDbSelector(!showDbSelector)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border-2 border-black bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:bg-gray-50 transition-all font-mono text-sm font-bold text-black"
          >
            <Database className="w-4 h-4 text-black" />
            <span className="text-xs sm:text-sm">{isConnected ? dbName || t.connected : t.noDatabase}</span>
            <ChevronDown className="w-3.5 h-3.5 text-black" />
          </button>

          {showDbSelector && (
            <div className="absolute top-[125%] left-0 w-56 p-1.5 z-50 bg-white border-2 border-black rounded-2xl shadow-[4px_4px_0px_rgba(0,0,0,1)]">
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

      {/* Right side */}
      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
        {/* Connection status */}
        <span className={`pill hidden sm:inline-flex ${isConnected ? "pill-success" : "pill-danger"}`}>
          <span className="pill-dot" /> {isConnected ? t.connected : t.disconnected}
        </span>

        <div className="w-[2px] h-6 bg-black hidden sm:block" />

        {/* User menu */}
        <div className="relative" ref={userMenuRef}>
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 pl-1 cursor-pointer"
          >
            {/* Avatar */}
            {session?.user?.image ? (
              <Image
                src={session.user.image}
                alt={session.user.name ?? "User"}
                width={36}
                height={36}
                className="w-9 h-9 rounded-full border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] object-cover"
              />
            ) : (
              <div
                className="w-9 h-9 rounded-full border-2 border-black flex items-center justify-center text-xs font-extrabold flex-shrink-0 bg-[#fef08a] shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black"
                title={session?.user?.name ?? "User Profile"}
              >
                {userInitials}
              </div>
            )}
            <ChevronDown
              className={`w-4 h-4 text-black transition-transform duration-200 ${showUserMenu ? "rotate-180" : ""}`}
            />
          </button>

          {/* Dropdown */}
          {showUserMenu && (
            <div
              className={`absolute top-[115%] ${isRTL ? "left-0" : "right-0"} w-56 z-50 bg-white border-2 border-black rounded-2xl shadow-[4px_4px_0px_rgba(0,0,0,1)] overflow-hidden`}
              style={{ fontFamily: isRTL ? "'Noto Sans Arabic', sans-serif" : undefined }}
            >
              {/* User info */}
              <div className="px-4 py-3 border-b-2 border-black bg-[#fef08a]">
                <div className="flex items-center gap-2.5" style={{ flexDirection: isRTL ? "row-reverse" : "row" }}>
                  {session?.user?.image ? (
                    <Image
                      src={session.user.image}
                      alt={session.user.name ?? "User"}
                      width={32}
                      height={32}
                      className="w-8 h-8 rounded-full border-2 border-black object-cover flex-shrink-0"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full border-2 border-black flex items-center justify-center text-xs font-extrabold bg-white text-black flex-shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                  <div className={`min-w-0 ${isRTL ? "text-right" : ""}`}>
                    <p className="text-xs font-extrabold text-black truncate">
                      {session?.user?.name ?? "User"}
                    </p>
                    <p className="text-[10px] text-gray-600 font-bold truncate">
                      {session?.user?.email ?? ""}
                    </p>
                  </div>
                </div>
              </div>

              {/* Sign out */}
              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-black hover:bg-[#ff7d7d] transition-colors cursor-pointer"
                style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
              >
                <LogOut className="w-4 h-4 flex-shrink-0" />
                <span>
                  {isRTL ? "تسجيل الخروج" : lang === "FR" ? "Se déconnecter" : "Sign out"}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
