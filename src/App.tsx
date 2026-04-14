import { useState, lazy, Suspense, useCallback } from "react";
import { Toaster } from "react-hot-toast";

import { ErrorBoundary } from "react-error-boundary";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

// Lazy-load components for code splitting
const Dashboard = lazy(() => import("./components/Dashboard"));
const Settings = lazy(() => import("./components/Settings"));
const Logs = lazy(() => import("./components/Logs"));
const Legal = lazy(() => import("./components/Legal"));

// Shared type for reporting modes
export type Mode = "shadow" | "turbo" | "safe";

// Fallback UI for Suspense - extracted to avoid recreation
function FallbackUI() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto" />
        <p className="text-gray-500 mt-2">Loading...</p>
      </div>
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "settings" | "logs" | "legal">("dashboard");
  const [mode, setMode] = useState<Mode>("shadow");

  const handleTabChange = useCallback((tab: "dashboard" | "settings" | "logs" | "legal") => {
    setActiveTab(tab);
  }, []);

  return (
    <ErrorBoundary
      FallbackComponent={({ error }) => (
        <div className="flex items-center justify-center h-screen bg-red-50">
          <div className="text-center p-8 bg-white rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-red-600">⚠️ Something went wrong</h2>
            <p className="text-gray-700 mt-2">
              {error instanceof Error ? error.message : "An unknown error occurred."}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Reload Page
            </button>
          </div>
        </div>
      )}
    >
      <div className="flex h-screen bg-gray-50">
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#22c55e',
                secondary: '#fff',
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
        <Sidebar activeTab={activeTab} setActiveTab={handleTabChange} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
            <Suspense fallback={<FallbackUI />}>
              {activeTab === "dashboard" && <Dashboard mode={mode} setMode={setMode} />}
              {activeTab === "settings" && <Settings />}
              {activeTab === "logs" && <Logs />}
              {activeTab === "legal" && <Legal />}
            </Suspense>
          </main>
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default App;
