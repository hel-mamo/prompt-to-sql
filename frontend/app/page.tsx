"use client";

import { useEffect, useState } from "react";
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
import DatabaseConnection from "@/components/DatabaseConnection";
import QueryPanel from "@/components/QueryPanel";
import GeneratedSQL from "@/components/GeneratedSQL";
import ResultsTable from "@/components/ResultsTable";
import Stepper from "@/components/Stepper";
import Toast from "@/components/Toast";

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
  const [isConnected, setIsConnected] = useState(false);
  const [dbConfig, setDbConfig] = useState({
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
      setConnectionError("Host is required");
      return;
    }
    setConnectionError("");
    setLoading(true);

    try {
      await testDatabaseConnection(dbConfig);
      showToast("Connection test passed", "success");
    } catch (err) {
      showToast("Connection test failed: " + (err as Error).message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleConnectDatabase = async () => {
    if (!dbConfig.host) {
      setConnectionError("Host is required");
      return;
    }
    setConnectionError("");
    setLoading(true);

    try {
      await testDatabaseConnection(dbConfig);
      setIsConnected(true);
      setCurrentStep(2);
      showToast(`Connected to ${dbConfig.database}`, "success");
    } catch (err) {
      showToast("Connection failed: " + (err as Error).message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateSQL = async () => {
    if (!question.trim()) {
      showToast("Enter a question first", "error");
      return;
    }

    setLoading(true);
    try {
      const response = await generateSQL(question, dbConfig);
      setGeneratedSQL(response.sql);
      if (response.id) {
        setActiveQueryId(response.id);
      }
      setSqlGenerated(true);
      setCurrentStep(3);
      showToast("SQL generated", "success");
      await loadHistory();
    } catch (err) {
      showToast("Failed to generate SQL: " + (err as Error).message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleExecuteQuery = async () => {
    if (!sqlGenerated) return;

    setLoading(true);
    try {
      const response = await executeSQLQuery(question, dbConfig);
      setGeneratedSQL(response.sql);
      setQueryResults(response.data);
      if (response.id) {
        setActiveQueryId(response.id);
      }
      setCurrentStep(4);
      showToast(`Query executed · ${response.row_count} rows returned`, "success");
      await loadHistory();
    } catch (err) {
      showToast("Query failed: " + (err as Error).message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectQuery = (query: QueryItem) => {
    setQuestion(query.question);
    setGeneratedSQL(query.generated_sql);
    setSqlGenerated(true);
    setQueryResults(null);
    setActiveQueryId(query.id);

    if (query.database_name) {
      setDbConfig((prev) => ({
        ...prev,
        database: query.database_name,
      }));
    }

    setCurrentStep(3);
    showToast("Loaded query from history", "info");
  };

  const handleSaveQuery = async (id: string, name: string) => {
    try {
      await saveQuery(id, name);
      showToast("Query bookmarked", "success");
      await loadHistory();
    } catch (err) {
      showToast("Failed to save query: " + (err as Error).message, "error");
    }
  };

  const handleUnsaveQuery = async (id: string) => {
    try {
      await unsaveQuery(id);
      showToast("Removed bookmark", "info");
      await loadHistory();
    } catch (err) {
      showToast("Failed to unsave query: " + (err as Error).message, "error");
    }
  };

  const handleNewQuery = () => {
    setQuestion("");
    setGeneratedSQL("");
    setSqlGenerated(false);
    setQueryResults(null);
    setActiveQueryId(null);
    setCurrentStep(isConnected ? 2 : 1);
    showToast("Started a new query", "info");
  };

  return (
    <div className="relative z-10 flex h-screen overflow-hidden bg-app text-primary">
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
            <GeneratedSQL sql={generatedSQL} />

            {/* Results Table */}
            <ResultsTable results={queryResults} />

            <p className="text-center text-xs text-muted py-4">
              QueryMind AI · powered by Next.js 15 + AI
            </p>
          </div>
        </main>
      </div>

      {/* Toast Container */}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
