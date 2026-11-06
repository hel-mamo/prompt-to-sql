import React, { useState, useMemo } from "react";
import { Search, Download, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

interface ResultsTableProps {
  results: Record<string, unknown>[] | null;
  error?: string;
}

export default function ResultsTable({ results, error }: ResultsTableProps) {
  const { t, isRTL } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const pageSize = 8;

  const filteredAndSorted = useMemo(() => {
    if (!results) return [];

    let filtered = results.filter((row) =>
      Object.values(row).some((val) =>
        String(val).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );

    if (sortKey) {
      filtered.sort((a, b) => {
        const av = a[sortKey];
        const bv = b[sortKey];
        const cmp =
          typeof av === "string"
            ? av.localeCompare(String(bv))
            : (av as number) - (bv as number);
        return sortDir === "asc" ? cmp : -cmp;
      });
    }

    return filtered;
  }, [results, searchTerm, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / pageSize));
  const validPage = Math.min(currentPage, totalPages);
  const start = (validPage - 1) * pageSize;
  const pageRows = filteredAndSorted.slice(start, start + pageSize);

  const columns =
    results && results.length > 0 ? Object.keys(results[0]) : [];

  const handleSort = (col: string) => {
    if (sortKey === col) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(col);
      setSortDir("asc");
    }
  };

  const handleExportCSV = () => {
    if (!results) return;
    const header = columns.join(",");
    const rows = results.map((row) =>
      columns
        .map((col) => {
          const val = row[col];
          return typeof val === "string" && val.includes(",")
            ? `"${val}"`
            : val;
        })
        .join(",")
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "results.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <section
      className="card p-5 sm:p-6 bg-white text-black"
      dir={isRTL ? "rtl" : "ltr"}
      style={{ fontFamily: isRTL ? "'Noto Sans Arabic', sans-serif" : undefined }}
    >
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div>
          <h2 className="font-display font-extrabold text-base text-black">{t.results}</h2>
          <p className="text-xs text-gray-500 font-bold">
            {results
              ? `${filteredAndSorted.length} ${t.rows}`
              : t.runQueryToSeeResults}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <Search className={`w-4 h-4 absolute ${isRTL ? "right-3" : "left-3"} top-1/2 -translate-y-1/2 text-black stroke-2`} />
            <input
              className={`input ${isRTL ? "pr-9" : "pl-9"} !py-2 w-44 sm:w-56 rounded-full border-2 border-black bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)] focus:translate-y-[-1px] focus:shadow-[3px_3px_0px_rgba(0,0,0,1)] text-black font-bold`}
              type="text"
              placeholder={t.searchResults}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
          <button
            onClick={handleExportCSV}
            disabled={!results || results.length === 0}
            className="btn btn-secondary btn-neo-white font-bold text-black border-2 border-black"
          >
            <Download className="w-4 h-4 text-black stroke-2" /> {t.exportCSV}
          </button>
        </div>
      </div>

      {error ? (
        <div className="fade-mask min-h-32 rounded-xl border-2 border-black bg-white">
          <p className="p-6 text-center font-mono text-sm font-bold text-red-600 whitespace-pre-wrap">
            {error}
          </p>
        </div>
      ) : !results ? (
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="skeleton h-10 w-full" />
          ))}
        </div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl border-2 border-black bg-white shadow-[3px_3px_0px_rgba(0,0,0,1)]">
            <table className="w-full text-sm" style={{ direction: "ltr" }}>
              <thead>
                <tr style={{ background: "var(--accent)", borderBottom: "2px solid #000000" }}>
                  {columns.map((col) => (
                    <th
                      key={col}
                      onClick={() => handleSort(col)}
                      className="sortable text-left font-extrabold text-black text-xs uppercase tracking-wide px-4 py-3 cursor-pointer hover:bg-white/20 transition-all border-r border-black last:border-r-0"
                    >
                      {col} {sortKey === col && (sortDir === "asc" ? "↑" : "↓")}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody id="table-body" className="font-mono">
                {pageRows.length > 0 ? (
                  pageRows.map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-black last:border-b-0 hover:bg-[#f1f5f9] transition-colors"
                    >
                      {columns.map((col) => (
                        <td key={col} className="px-4 py-3 text-black font-bold text-xs border-r border-black last:border-r-0">
                          {String(row[col])}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className="px-4 py-8 text-center text-gray-500 font-bold"
                    >
                      {t.noMatchingRows}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between mt-5 flex-wrap gap-2">
            <span className="text-xs text-gray-500 font-bold">
              {filteredAndSorted.length > 0
                ? `${t.showing} ${start + 1}–${Math.min(start + pageSize, filteredAndSorted.length)} ${t.of} ${filteredAndSorted.length} ${t.rows}`
                : t.noMatchingRows}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, validPage - 1))}
                disabled={validPage <= 1}
                className="w-8 h-8 flex items-center justify-center rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_rgba(0,0,0,1)] active:translate-y-0 active:shadow-[0px_0px_0px_rgba(0,0,0,1)] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-[1px_1px_0px_rgba(0,0,0,1)] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 text-black stroke-2" />
              </button>
              <span className="text-xs font-extrabold text-black px-2">
                {t.page} {validPage} {t.of} {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, validPage + 1))}
                disabled={validPage >= totalPages}
                className="w-8 h-8 flex items-center justify-center rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_rgba(0,0,0,1)] active:translate-y-0 active:shadow-[0px_0px_0px_rgba(0,0,0,1)] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-[1px_1px_0px_rgba(0,0,0,1)] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 text-black stroke-2" />
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
