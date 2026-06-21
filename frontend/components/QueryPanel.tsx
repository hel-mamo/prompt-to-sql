import React from "react";
import { MessageCircle, Sparkles, Play } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

interface QueryPanelProps {
  question: string;
  onQuestionChange: (q: string) => void;
  onGenerate: () => void;
  onExecute: () => void;
  isConnected: boolean;
  sqlGenerated: boolean;
  loading: boolean;
}

export default function QueryPanel({
  question,
  onQuestionChange,
  onGenerate,
  onExecute,
  isConnected,
  sqlGenerated,
  loading,
}: QueryPanelProps) {
  const { t, isRTL } = useLanguage();

  return (
    <section
      className={`card p-5 sm:p-6 bg-white ${!isConnected ? "opacity-60" : ""}`}
      dir={isRTL ? "rtl" : "ltr"}
      style={{ fontFamily: isRTL ? "'Noto Sans Arabic', sans-serif" : undefined }}
    >
      <div className="flex items-center gap-2.5 mb-1">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border-2 border-black bg-[#98ec6f] shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          <MessageCircle className="w-4.5 h-4.5 text-black" />
        </div>
        <div>
          <h2 className="font-display font-extrabold text-base text-black">{t.askYourDatabase}</h2>
          <p className="text-xs text-gray-500 font-bold">
            {isConnected ? t.connectedAskAnything : t.connectFirst}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <textarea
          rows={3}
          disabled={!isConnected}
          className="input resize-none text-black font-bold border-2 border-black bg-white"
          placeholder={t.askPlaceholder}
          value={question}
          onChange={(e) => onQuestionChange(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-2 mt-4 flex-wrap">
        <span className="text-xs text-black font-extrabold mr-1">{t.tryAsking}</span>
        {t.exampleQueries.map((q) => (
          <button
            key={q}
            onClick={() => onQuestionChange(q)}
            disabled={!isConnected}
            className="chip font-bold text-black border-2 border-black bg-white"
          >
            {q}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 mt-6">
        <button
          onClick={onGenerate}
          disabled={!isConnected || loading}
          className="btn btn-primary btn-neo-purple font-bold text-black"
        >
          <Sparkles className="w-4 h-4 text-black stroke-2" /> {loading ? t.generating : t.generateSQL}
        </button>
        <button
          onClick={onExecute}
          disabled={!sqlGenerated || loading}
          className="btn btn-secondary btn-neo-black font-bold text-white"
        >
          <Play className="w-4 h-4 text-white stroke-2 fill-white" /> {loading ? t.running : t.executeQuery}
        </button>
      </div>
    </section>
  );
}
