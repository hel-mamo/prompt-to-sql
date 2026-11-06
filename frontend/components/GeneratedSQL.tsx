import React, { useState } from "react";
import { Copy, ChevronDown, ChevronUp, Pencil, Save, Terminal } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

interface GeneratedSQLProps {
  sql: string;
  onSqlChange: (sql: string) => void;
}

export default function GeneratedSQL({ sql, onSqlChange }: GeneratedSQLProps) {
  const { t, isRTL } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const handleCopy = async () => {
    if (sql) {
      await navigator.clipboard.writeText(sql);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      className="card p-5 sm:p-6 bg-black border-2 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] text-white"
      dir={isRTL ? "rtl" : "ltr"}
      style={{ fontFamily: isRTL ? "'Noto Sans Arabic', sans-serif" : undefined }}
    >
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          <span className="badge badge-amber bg-[#fef08a] text-black font-extrabold border-2 border-black rounded-full shadow-[2px_2px_0px_rgba(0,0,0,1)]">
            <Terminal className="w-3.5 h-3.5 text-black stroke-2" /> SQL
          </span>
          <span className="badge badge-teal text-black font-extrabold border-2 border-black rounded-full shadow-[2px_2px_0px_rgba(0,0,0,1)]" style={{ backgroundColor: "var(--accent)" }}>
            PostgreSQL
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="w-9 h-9 flex items-center justify-center rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-y-[-1.5px] hover:shadow-[3px_3px_0px_rgba(0,0,0,1)] active:translate-y-0 active:shadow-[0px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer"
            title={isEditing ? t.saveSQL : t.editSQL}
          >
            {isEditing ? <Save className="w-4 h-4 text-black stroke-2" /> : <Pencil className="w-4 h-4 text-black stroke-2" />}
          </button>
          <button
            onClick={handleCopy}
            className="w-9 h-9 flex items-center justify-center rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-y-[-1.5px] hover:shadow-[3px_3px_0px_rgba(0,0,0,1)] active:translate-y-0 active:shadow-[0px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer"
            title={copied ? t.copied : t.copySQL}
          >
            <Copy className="w-4 h-4 text-black stroke-2" />
          </button>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-9 h-9 flex items-center justify-center rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-y-[-1.5px] hover:shadow-[3px_3px_0px_rgba(0,0,0,1)] active:translate-y-0 active:shadow-[0px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer"
            title={isExpanded ? t.collapse : t.expand}
          >
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 text-black stroke-2" />
            ) : (
              <ChevronDown className="w-4 h-4 text-black stroke-2" />
            )}
          </button>
        </div>
      </div>

      <div
        className="fade-mask"
        style={{
          maxHeight: isExpanded ? "none" : "150px",
          transition: "max-height 0.25s ease",
        }}
      >
        {isEditing ? (
          <textarea
            value={sql}
            onChange={(event) => onSqlChange(event.target.value)}
            placeholder={t.sqlPlaceholder}
            className="w-full min-h-36 resize-y font-mono text-[0.85rem] leading-relaxed overflow-x-auto p-4 rounded-xl border-2 border-black shadow-[inset_2px_2px_6px_rgba(0,0,0,0.6)] outline-none"
            style={{
              background: "#0c0e14",
              color: "#98ec6f",
              direction: "ltr",
              textAlign: "left",
            }}
            autoFocus
          />
        ) : (
          <pre
            className="font-mono text-[0.85rem] leading-relaxed overflow-x-auto p-4 rounded-xl border-2 border-black shadow-[inset_2px_2px_6px_rgba(0,0,0,0.6)]"
          style={{
            background: "#0c0e14",
            color: "#98ec6f",
            direction: "ltr",
            textAlign: "left",
          }}
          >
            <code>{sql || t.sqlPlaceholder}</code>
          </pre>
        )}
      </div>
    </section>
  );
}
