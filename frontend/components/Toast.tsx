import React from "react";
import {
  CheckCircle2,
  AlertCircle,
  Info,
} from "lucide-react";

interface ToastProps {
  message: string;
  type: "success" | "error" | "info";
}

export default function Toast({ message, type }: ToastProps) {
  const colors = {
    success: {
      icon: CheckCircle2,
      color: "#000000",
      bg: "#98ec6f",
    },
    error: {
      icon: AlertCircle,
      color: "#000000",
      bg: "#ff7d7d",
    },
    info: {
      icon: Info,
      color: "#000000",
      bg: "#a1a8f7",
    },
  };

  const c = colors[type];
  const Icon = c.icon;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 toast card flex items-center gap-2.5 px-4 py-3 text-sm font-bold max-w-xs bg-white text-black border-2 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)]"
      style={{
        animation: "toastIn 0.22s ease-out",
      }}
    >
      <span
        className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 border border-black shadow-[1px_1px_0px_rgba(0,0,0,1)]"
        style={{ background: c.bg }}
      >
        <Icon className="w-4 h-4 text-black stroke-2" />
      </span>
      <span>{message}</span>
    </div>
  );
}
