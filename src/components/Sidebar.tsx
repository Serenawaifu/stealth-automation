import { FiSettings, FiShield, FiAlertTriangle, FiLock, FiYoutube, FiFacebook, FiActivity } from "react-icons/fi";

interface SidebarProps {
  activeTab: "dashboard" | "settings" | "logs" | "legal";
  setActiveTab: (tab: "dashboard" | "settings" | "logs" | "legal") => void;
}

const TABS = [
  { id: "dashboard" as const, label: "Dashboard", icon: FiShield },
  { id: "settings" as const, label: "Settings", icon: FiSettings },
  { id: "logs" as const, label: "Logs", icon: FiActivity },
  { id: "legal" as const, label: "Legal", icon: FiLock },
];

const PLATFORMS = [
  { id: "youtube", label: "YouTube", icon: FiYoutube, color: "text-red-500" },
  { id: "facebook", label: "Facebook", icon: FiFacebook, color: "text-blue-500" },
];

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <aside className="w-64 bg-gray-800 text-gray-100 flex flex-col" role="navigation" aria-label="Main navigation">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-xl font-bold flex items-center">
          <FiShield className="mr-2 text-blue-500" />
          Reporting Tool
        </h1>
        <p className="text-xs text-gray-400 mt-1">v1.0.0</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center w-full p-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-blue-600 text-white shadow-md"
                  : "hover:bg-gray-700 text-gray-300 hover:text-white"
              }`}
              aria-current={isActive ? "page" : undefined}
              aria-label={tab.label}
            >
              <Icon className="mr-3" aria-hidden="true" />
              <span className="font-medium">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Platform Status */}
      <div className="p-4 border-t border-gray-700">
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Platforms</h2>
        <div className="space-y-2">
          {PLATFORMS.map((platform) => {
            const Icon = platform.icon;
            return (
              <div key={platform.id} className="flex items-center p-2 rounded-lg hover:bg-gray-700 transition-colors">
                <Icon className={`mr-3 ${platform.color}`} aria-hidden="true" />
                <span className="text-sm text-gray-300">{platform.label}</span>
                <span className="ml-auto w-2 h-2 rounded-full bg-green-500" aria-label="Connected" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="p-4 border-t border-gray-700 bg-gray-900">
        <p className="text-xs text-gray-400 leading-relaxed">
          <FiAlertTriangle className="inline mr-1 text-yellow-500" />
          For ethical reporting only. Misuse may violate laws.
        </p>
      </div>
    </aside>
  );
}
