"use client";

import { useEffect } from "react";
import { useState } from "react";
import {
  generateSQL,
  executeSQLQuery,
  testDatabaseConnection,
  fetchQueryHistory,
  fetchSavedQueries,
  saveQuery,
  unsaveQuery,
} from "@/services/api";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DatabaseConnection, {
  type DatabaseConnectionConfig,
} from "@/components/DatabaseConnection";
import QueryPanel from "@/components/QueryPanel";
import GeneratedSQL from "@/components/GeneratedSQL";
import ResultsTable from "@/components/ResultsTable";
import Stepper from "@/components/Stepper";
import Toast from "@/components/Toast";
import { useLanguage } from "@/lib/LanguageContext";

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

export default function Home() {
  const { t, isRTL } = useLanguage();

  const [isConnected, setIsConnected] = useState(false);
  const [dbConfig, setDbConfig] = useState<DatabaseConnectionConfig>({
    database_type: "postgresql",
    host: "",
    port: 5432,
    database: "",
    username: "",
    password: "",
  });

  const [question, setQuestion] = useState("");
  const [generatedSQL, setGeneratedSQL] = useState("");
  const [sqlGenerated, setSqlGenerated] = useState(false);
  const [queryResults, setQueryResults] = useState<Record<string, unknown>[] | null>(null);
  const [executionError, setExecutionError] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [connectionError, setConnectionError] = useState("");
  const [showPasswordField, setShowPasswordField] = useState(false);

  // Query logging states
  const [history, setHistory] = useState<QueryItem[]>([]);
  const [savedQueries, setSavedQueries] = useState<QueryItem[]>([]);
  const [activeQueryId, setActiveQueryId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const loadHistory = async () => {
    try {
      const histData = await fetchQueryHistory();
      const savedData = await fetchSavedQueries();
      setHistory(histData);
      setSavedQueries(savedData);
    } catch (err) {
      console.error("Failed to load query history:", err);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleTestConnection = async () => {
    if (!dbConfig.host) {
      setConnectionError(t.hostRequired);
      return;
    }
    setConnectionError("");
    setLoading(true);

    try {
      await testDatabaseConnection(dbConfig);
      showToast(t.connectionTestPassed, "success");
    } catch (err) {
      showToast(t.connectionTestFailed + (err as Error).message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleConnectDatabase = async () => {
    if (!dbConfig.host) {
      setConnectionError(t.hostRequired);
      return;
    }
    setConnectionError("");
    setLoading(true);

    try {
      await testDatabaseConnection(dbConfig);
      setIsConnected(true);
      setCurrentStep(2);
      showToast(`${t.connectedTo}${dbConfig.database}`, "success");
    } catch (err) {
      showToast(t.connectionFailed + (err as Error).message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateSQL = async () => {
    if (!question.trim()) {
      showToast(t.enterQuestionFirst, "error");
      return;
    }

    setLoading(true);
    setExecutionError("");
    try {
      const response = await generateSQL(question, dbConfig);
      setGeneratedSQL(response.sql);
      if (response.id) {
        setActiveQueryId(response.id);
      }
      setSqlGenerated(true);
      setCurrentStep(3);
      showToast(t.sqlGenerated, "success");
      await loadHistory();
    } catch (err) {
      showToast(t.failedToGenerateSQL + (err as Error).message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleExecuteQuery = async () => {
    if (!sqlGenerated) return;

    setLoading(true);
    setExecutionError("");
    setQueryResults(null);
    try {
      const response = await executeSQLQuery(question, dbConfig, activeQueryId, generatedSQL);
      setGeneratedSQL(response.sql);
      setQueryResults(response.data);
      if (response.id) {
        setActiveQueryId(response.id);
      }
      setCurrentStep(4);
      showToast(`${t.queryExecuted}${response.row_count}${t.rowsReturned}`, "success");
      await loadHistory();
    } catch (err) {
      const message = t.queryFailed + (err as Error).message;
      setExecutionError(message);
      showToast(message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectQuery = (query: QueryItem) => {
    setQuestion(query.question);
    setGeneratedSQL(query.generated_sql);
    setSqlGenerated(true);
    setQueryResults(null);
    setExecutionError("");
    setActiveQueryId(query.id);

    if (query.database_name) {
      setDbConfig((prev) => ({
        ...prev,
        database: query.database_name,
      }));
    }

    setCurrentStep(3);
    showToast(t.loadedQueryFromHistory, "info");
  };

  const handleSaveQuery = async (id: string, name: string) => {
    try {
      await saveQuery(id, name);
      showToast(t.queryBookmarked, "success");
      await loadHistory();
    } catch (err) {
      showToast(t.failedToSaveQuery + (err as Error).message, "error");
    }
  };

  const handleUnsaveQuery = async (id: string) => {
    try {
      await unsaveQuery(id);
      showToast(t.removedBookmark, "info");
      await loadHistory();
    } catch (err) {
      showToast(t.failedToUnsaveQuery + (err as Error).message, "error");
    }
  };

  const handleNewQuery = () => {
    setQuestion("");
    setGeneratedSQL("");
    setSqlGenerated(false);
    setQueryResults(null);
    setExecutionError("");
    setActiveQueryId(null);
    setCurrentStep(isConnected ? 2 : 1);
    showToast(t.startedNewQuery, "info");
  };

  return (
    <div
      className="relative z-10 flex h-screen overflow-hidden bg-app text-primary"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="bg-grid"></div>
      <div className="bg-glow"></div>

      <Sidebar
        isConnected={isConnected}
        onNewQuery={handleNewQuery}
        history={history}
        savedQueries={savedQueries}
        activeQueryId={activeQueryId}
        onSelectQuery={handleSelectQuery}
        onSaveQuery={handleSaveQuery}
        onUnsaveQuery={handleUnsaveQuery}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Header */}
        <Header isConnected={isConnected} dbName={dbConfig.database} setIsSidebarOpen={setIsSidebarOpen} />

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
            {/* Stepper */}
            <Stepper currentStep={currentStep} />

            {/* Database Connection Section */}
            <DatabaseConnection
              config={dbConfig}
              onConfigChange={setDbConfig}
              onTest={handleTestConnection}
              onConnect={handleConnectDatabase}
              loading={loading}
              error={connectionError}
              showPassword={showPasswordField}
              onTogglePassword={() => setShowPasswordField(!showPasswordField)}
            />

            {/* Query Panel */}
            <QueryPanel
              question={question}
              onQuestionChange={setQuestion}
              onGenerate={handleGenerateSQL}
              onExecute={handleExecuteQuery}
              isConnected={isConnected}
              sqlGenerated={sqlGenerated}
              loading={loading}
            />

            {/* Generated SQL */}
            <GeneratedSQL sql={generatedSQL} onSqlChange={setGeneratedSQL} />

            {/* Results Table */}
            <ResultsTable results={queryResults} error={executionError} />

            <p
              className="text-center text-xs text-muted py-4"
              style={{ fontFamily: isRTL ? "'Noto Sans Arabic', sans-serif" : undefined }}
            >
              {t.footer}
            </p>
          </div>
        </main>
      </div>

      {/* Toast Container */}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
