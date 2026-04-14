import { useState, useMemo } from "react";
import { FiActivity, FiInfo, FiCheckCircle, FiAlertCircle, FiXCircle, FiTrash2, FiFilter, FiDownload } from "react-icons/fi";

interface LogEntry {
  id: string;
  message: string;
  timestamp: Date;
  type: "info" | "success" | "warning" | "error";
  platform?: "youtube" | "facebook";
  mode?: "shadow" | "turbo" | "safe";
}

const LOG_ICONS = {
  info: FiInfo,
  success: FiCheckCircle,
  warning: FiAlertCircle,
  error: FiXCircle,
};

const LOG_COLORS = {
  info: "text-blue-600 bg-blue-50 border-blue-200",
  success: "text-green-600 bg-green-50 border-green-200",
  warning: "text-yellow-600 bg-yellow-50 border-yellow-200",
  error: "text-red-600 bg-red-50 border-red-200",
};

// Mock data for demo purposes
const MOCK_LOGS: LogEntry[] = [
  { id: "1", message: "Reporting session started in Shadow Mode", timestamp: new Date(Date.now() - 3600000), type: "info", mode: "shadow" },
  { id: "2", message: "Proxy rotated (Luminati - Residential)", timestamp: new Date(Date.now() - 3500000), type: "info" },
  { id: "3", message: "CAPTCHA solved successfully (2Captcha)", timestamp: new Date(Date.now() - 3400000), type: "success" },
  { id: "4", message: "Report submitted to YouTube", timestamp: new Date(Date.now() - 3300000), type: "success", platform: "youtube" },
  { id: "5", message: "Rate limit detected. Waiting 30 seconds...", timestamp: new Date(Date.now() - 3200000), type: "warning" },
  { id: "6", message: "Report submitted to Facebook", timestamp: new Date(Date.now() - 3100000), type: "success", platform: "facebook" },
  { id: "7", message: "Account rotated (Account #3)", timestamp: new Date(Date.now() - 3000000), type: "info" },
  { id: "8", message: "Session completed. 15 reports sent.", timestamp: new Date(Date.now() - 2900000), type: "success" },
];

export default function Logs() {
  const [logs, setLogs] = useState<LogEntry[]>(MOCK_LOGS);
  const [filterType, setFilterType] = useState<LogEntry["type"] | "all">("all");
  const [filterPlatform, setFilterPlatform] = useState<LogEntry["platform"] | "all">("all");
  const [isAutoScroll, setIsAutoScroll] = useState(true);

  // Filter logs based on selected filters
  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      if (filterType !== "all" && log.type !== filterType) return false;
      if (filterPlatform !== "all" && log.platform !== filterPlatform) return false;
      return true;
    });
  }, [logs, filterType, filterPlatform]);

  // Format timestamp
  const formatTimestamp = (date: Date) => {
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  // Clear all logs
  const handleClearLogs = () => {
    setLogs([]);
  };

  // Export logs as JSON
  const handleExportLogs = () => {
    const dataStr = JSON.stringify(logs, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `reporting-logs-${new Date().toISOString().split("T")[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Stats
  const stats = useMemo(() => {
    const total = logs.length;
    const successCount = logs.filter((l) => l.type === "success").length;
    const errorCount = logs.filter((l) => l.type === "error").length;
    const successRate = total > 0 ? Math.round((successCount / total) * 100) : 0;
    return { total, successCount, errorCount, successRate };
  }, [logs]);

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Events</p>
              <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
            </div>
            <FiActivity className="text-blue-500 text-2xl" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Success</p>
              <p className="text-2xl font-bold text-green-600">{stats.successCount}</p>
            </div>
            <FiCheckCircle className="text-green-500 text-2xl" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Errors</p>
              <p className="text-2xl font-bold text-red-600">{stats.errorCount}</p>
            </div>
            <FiAlertCircle className="text-red-500 text-2xl" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Success Rate</p>
              <p className="text-2xl font-bold text-blue-600">{stats.successRate}%</p>
            </div>
            <FiActivity className="text-blue-500 text-2xl" />
          </div>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="bg-white p-4 rounded-xl shadow">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Filter by Type */}
            <div className="flex items-center">
              <FiFilter className="mr-2 text-gray-400" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as LogEntry["type"] | "all")}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                aria-label="Filter by log type"
              >
                <option value="all">All Types</option>
                <option value="info">Info</option>
                <option value="success">Success</option>
                <option value="warning">Warning</option>
                <option value="error">Error</option>
              </select>
            </div>

            {/* Filter by Platform */}
            <select
              value={filterPlatform}
              onChange={(e) => setFilterPlatform(e.target.value as LogEntry["platform"] | "all")}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              aria-label="Filter by platform"
            >
              <option value="all">All Platforms</option>
              <option value="youtube">YouTube</option>
              <option value="facebook">Facebook</option>
            </select>

            {/* Auto Scroll Toggle */}
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isAutoScroll}
                onChange={(e) => setIsAutoScroll(e.target.checked)}
                className="sr-only peer"
              />
              <div className="relative inline-flex items-center w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600">
                <span className="ml-7 text-xs text-gray-500">Auto-scroll</span>
              </div>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportLogs}
              className="flex items-center px-3 py-2 text-sm text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              aria-label="Export logs"
            >
              <FiDownload className="mr-2" />
              Export
            </button>
            <button
              onClick={handleClearLogs}
              className="flex items-center px-3 py-2 text-sm text-red-700 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
              aria-label="Clear logs"
            >
              <FiTrash2 className="mr-2" />
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Log List */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
          <FiActivity className="mr-2" />
          Activity Logs
          <span className="ml-2 px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-full">
            {filteredLogs.length} events
          </span>
        </h2>
        <div 
          className={`space-y-2 max-h-96 overflow-y-auto ${isAutoScroll ? "scroll-smooth" : ""}`}
          role="log"
          aria-label="Activity logs"
        >
          {filteredLogs.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <FiActivity className="mx-auto text-4xl mb-2 text-gray-300" />
              <p>No logs to display</p>
            </div>
          ) : (
            filteredLogs.map((log) => {
              const Icon = LOG_ICONS[log.type];
              return (
                <div
                  key={log.id}
                  className={`flex items-center p-3 rounded-lg border ${LOG_COLORS[log.type]}`}
                >
                  <Icon className="mr-3 flex-shrink-0" aria-hidden="true" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{log.message}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-500">{formatTimestamp(log.timestamp)}</span>
                      {log.platform && (
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          log.platform === "youtube" ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"
                        }`}>
                          {log.platform}
                        </span>
                      )}
                      {log.mode && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                          {log.mode}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
