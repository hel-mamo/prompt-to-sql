"use client";

import { useEffect, useState } from "react";
import { healthCheck } from "@/services/api";

export default function Home() {
  const [status, setStatus] = useState("checking...");
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    healthCheck()
      .then((data) => {
        if (data.status === "ok") {
          setStatus("✅ Connected");
          setIsConnected(true);
        } else {
          setStatus("❌ Error");
          setIsConnected(false);
        }
      })
      .catch(() => {
        setStatus("❌ Offline");
        setIsConnected(false);
      });
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Prompt-to-SQL AI</h1>
        <p className="text-slate-400 mb-8">Convert natural language to SQL queries</p>
        
        <div className={`p-4 rounded-lg border-2 mb-8 ${
          isConnected 
            ? "bg-green-900/20 border-green-500" 
            : "bg-red-900/20 border-red-500"
        }`}>
          <p className="text-lg">Backend Status: <span className="font-bold">{status}</span></p>
        </div>

        <div className="bg-slate-700/50 p-6 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Features</h2>
          <ul className="space-y-2 text-slate-300">
            <li>• Convert English to SQL</li>
            <li>• AI-powered query generation</li>
            <li>• Real-time results</li>
          </ul>
        </div>
      </div>
    </main>
  );
}