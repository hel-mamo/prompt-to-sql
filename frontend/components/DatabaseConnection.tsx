import React from "react";
import { Server, Eye, EyeOff, Zap, PlugZap, AlertTriangle } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export interface DatabaseConnectionConfig {
  database_type: string;
  host: string;
  port: number;
  database: string;
  username: string;
  password: string;
}

interface DatabaseConnectionProps {
  config: DatabaseConnectionConfig;
  onConfigChange: (config: DatabaseConnectionConfig) => void;
  onTest: () => void;
  onConnect: () => void;
  loading: boolean;
  error: string;
  showPassword: boolean;
  onTogglePassword: () => void;
}

export default function DatabaseConnection({
  config,
  onConfigChange,
  onTest,
  onConnect,
  loading,
  error,
  showPassword,
  onTogglePassword,
}: DatabaseConnectionProps) {
  const { t, isRTL } = useLanguage();

  const handleChange = <K extends keyof DatabaseConnectionConfig>(
    field: K,
    value: DatabaseConnectionConfig[K]
  ) => {
    onConfigChange({ ...config, [field]: value });
  };

  return (
    <section
      className="card p-5 sm:p-6 bg-white"
      dir={isRTL ? "rtl" : "ltr"}
      style={{ fontFamily: isRTL ? "'Noto Sans Arabic', sans-serif" : undefined }}
    >
      <div className="flex items-start justify-between mb-5 gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)]" style={{ backgroundColor: "var(--accent)" }}>
            <Server className="w-4.5 h-4.5 text-black" />
          </div>
          <div>
            <h2 className="font-display font-extrabold text-base text-black">{t.databaseConnection}</h2>
            <p className="text-xs text-gray-500 font-bold">{t.postgresCredentials}</p>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-4 flex items-start gap-2.5 px-3.5 py-3 rounded-xl border-2 border-black bg-[#ff7d7d] shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black">
          <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-black stroke-2" />
          <p className="text-sm font-bold">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2">
          <label className="field-label text-black">{t.host}</label>
          <input
            className="input"
            type="text"
            placeholder="localhost"
            value={config.host}
            onChange={(e) => handleChange("host", e.target.value)}
          />
        </div>
        <div>
          <label className="field-label text-black">{t.port}</label>
          <input
            className="input"
            type="number"
            placeholder="5432"
            value={config.port}
            onChange={(e) => handleChange("port", parseInt(e.target.value))}
          />
        </div>
        <div className="lg:col-span-2">
          <label className="field-label text-black">{t.database}</label>
          <input
            className="input"
            type="text"
            placeholder="test_db"
            value={config.database}
            onChange={(e) => handleChange("database", e.target.value)}
          />
        </div>
        <div className="lg:col-span-2">
          <label className="field-label text-black">{t.username}</label>
          <input
            className="input"
            type="text"
            placeholder="postgres"
            value={config.username}
            onChange={(e) => handleChange("username", e.target.value)}
          />
        </div>
        <div className="lg:col-span-3 relative">
          <label className="field-label text-black">{t.password}</label>
          <input
            className="input pr-10"
            type={showPassword ? "text" : "password"}
            placeholder={t.enterPassword}
            value={config.password}
            onChange={(e) => handleChange("password", e.target.value)}
          />
          <button
            type="button"
            onClick={onTogglePassword}
            className={`absolute ${isRTL ? "left-3" : "right-3"} top-[2.15rem] text-black hover:text-gray-700`}
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4 stroke-[2.5]" />
            ) : (
              <Eye className="w-4 h-4 stroke-[2.5]" />
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-6">
        <button
          onClick={onTest}
          disabled={loading}
          className="btn btn-secondary font-bold text-black btn-neo-white"
        >
          <Zap className="w-4 h-4 text-black stroke-2" /> {loading ? t.testing : t.testConnection}
        </button>
        <button
          onClick={onConnect}
          disabled={loading}
          className="btn btn-primary font-bold text-black btn-neo-green"
        >
          <PlugZap className="w-4 h-4 text-black stroke-2" /> {loading ? t.connecting : t.connectDatabase}
        </button>
      </div>
    </section>
  );
}
