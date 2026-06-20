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
      className="fixed bottom-4 left-0 right-0 mx-auto z-50 flex items-center gap-2 px-3 py-2 text-xs font-bold w-fit bg-white text-black border-2 border-black rounded-xl shadow-[2px_2px_0px_rgba(0,0,0,1)] whitespace-nowrap"
      style={{
        animation: "toastIn 0.22s ease-out",
      }}
    >
      <span
        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 border border-black shadow-[1px_1px_0px_rgba(0,0,0,1)]"
        style={{ background: c.bg }}
      >
        <Icon className="w-3 h-3 text-black stroke-2" />
      </span>
      <span>{message}</span>
    </div>
  );
}
