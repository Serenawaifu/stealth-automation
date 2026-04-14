import { useState, useCallback, useMemo } from "react";
import { FiShield, FiZap, FiLock, FiPlay, FiPause, FiSettings, FiTrendingUp } from "react-icons/fi";
import { toast } from "react-hot-toast";

// Mode type shared with App
export type Mode = "shadow" | "turbo" | "safe";

interface DashboardProps {
  mode: Mode;
  setMode: (mode: Mode) => void;
}

interface PlatformSettings {
  youtube: {
    enabled: boolean;
    delay: number;
    accounts: number;
    likeBoost: boolean;
  };
  facebook: {
    enabled: boolean;
    delay: number;
    accounts: number;
    commentBoost: boolean;
  };
}

const MODE_CONFIG = {
  shadow: {
    icon: FiShield,
    label: "Shadow Mode",
    description: "Undetectable reporting with residential proxies and randomized delays (15-30s).",
    color: "blue",
    features: ["Residential Proxies", "Randomized Delays", "CAPTCHA Bypass", "No WebRTC Leaks"],
  },
  turbo: {
    icon: FiZap,
    label: "Turbo Mode",
    description: "Fast submissions (1-5s delay) with datacenter proxies. Higher detection risk.",
    color: "yellow",
    features: ["Datacenter Proxies", "Fast Submissions", "CAPTCHA Bypass", "Higher Detection Risk"],
  },
  safe: {
    icon: FiLock,
    label: "Safe Mode",
    description: "Maximum anonymity using Tor network. For high-risk content (CSAM). Slower but safest.",
    color: "green",
    features: ["Tor Network", "No Cookies/Storage", "Manual CAPTCHA", "Maximum Anonymity"],
  },
} as const;

export default function Dashboard({ mode, setMode }: DashboardProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [showPlatformSettings, setShowPlatformSettings] = useState(false);
  const [platformSettings, setPlatformSettings] = useState<PlatformSettings>({
    youtube: { enabled: true, delay: 20, accounts: 5, likeBoost: true },
    facebook: { enabled: false, delay: 30, accounts: 10, commentBoost: false },
  });

  const handleStart = useCallback(() => {
    setIsRunning(true);
    toast.success(`🚀 Started reporting in ${MODE_CONFIG[mode].label}!`);
  }, [mode]);

  const handleStop = useCallback(() => {
    setIsRunning(false);
    toast.error("⏹️ Reporting stopped.");
  }, []);

  const handleModeChange = useCallback((newMode: Mode) => {
    if (isRunning) {
      toast.error("❌ Stop reporting before changing mode.");
      return;
    }
    setMode(newMode);
    toast.success(`Mode changed to ${MODE_CONFIG[newMode].label}`);
  }, [isRunning, setMode]);

  const handlePlatformSettingChange = useCallback(
    (platform: keyof PlatformSettings, field: string, value: boolean | number) => {
      setPlatformSettings((prev) => ({
        ...prev,
        [platform]: { ...prev[platform], [field]: value },
      }));
    },
    []
  );

  const currentModeConfig = MODE_CONFIG[mode];

  const modeButtonClasses = useMemo(
    () =>
      (modeId: Mode) =>
        `p-4 rounded-xl border-2 transition-all duration-200 ${
          mode === modeId
            ? `border-${MODE_CONFIG[modeId].color}-500 bg-${MODE_CONFIG[modeId].color}-50 shadow-md`
            : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
        }`,
    [mode]
  );

  return (
    <div className="space-y-6">
      {/* Mode Selection */}
      <div className="bg-white p-6 rounded-xl shadow">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">Reporting Mode</h2>
          <span className={`px-3 py-1 rounded-full text-sm font-medium bg-${currentModeConfig.color}-100 text-${currentModeConfig.color}-700`}>
            {currentModeConfig.label} Active
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(Object.keys(MODE_CONFIG) as Mode[]).map((modeId) => {
            const config = MODE_CONFIG[modeId];
            const Icon = config.icon;
            return (
              <button
                key={modeId}
                onClick={() => handleModeChange(modeId)}
                className={modeButtonClasses(modeId)}
                aria-label={`Select ${config.label}`}
              >
                <div className="flex items-center mb-2">
                  <Icon className={`mr-2 text-${config.color}-600`} />
                  <span className="font-semibold text-gray-800">{config.label}</span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{config.description}</p>
                <div className="flex flex-wrap gap-1">
                  {config.features.map((feature) => (
                    <span
                      key={feature}
                      className={`text-xs px-2 py-1 rounded-full bg-${config.color}-100 text-${config.color}-700`}
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Platform Settings Toggle */}
      <div className="bg-white p-6 rounded-xl shadow">
        <button
          onClick={() => setShowPlatformSettings(!showPlatformSettings)}
          className="flex items-center justify-between w-full"
        >
          <div className="flex items-center">
            <FiSettings className="mr-2 text-gray-600" />
            <h2 className="text-xl font-bold text-gray-800">Platform Settings</h2>
          </div>
          <span className={`transform transition-transform ${showPlatformSettings ? "rotate-180" : ""}`}>
            ▼
          </span>
        </button>
        {showPlatformSettings && (
          <div className="mt-4 space-y-4">
            {/* YouTube Settings */}
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <span className="text-red-500 mr-2 text-xl">▶</span>
                  <h3 className="font-semibold text-gray-800">YouTube</h3>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={platformSettings.youtube.enabled}
                    onChange={(e) => handlePlatformSettingChange("youtube", "enabled", e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              <div className={`space-y-3 ${!platformSettings.youtube.enabled ? "opacity-50 pointer-events-none" : ""}`}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Report Delay (seconds)</label>
                  <input
                    type="number"
                    min="1"
                    max="60"
                    value={platformSettings.youtube.delay}
                    onChange={(e) => handlePlatformSettingChange("youtube", "delay", parseInt(e.target.value) || 20)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Accounts in Rotation</label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={platformSettings.youtube.accounts}
                    onChange={(e) => handlePlatformSettingChange("youtube", "accounts", parseInt(e.target.value) || 5)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="likeBoost"
                    checked={platformSettings.youtube.likeBoost}
                    onChange={(e) => handlePlatformSettingChange("youtube", "likeBoost", e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="likeBoost" className="ml-2 text-sm text-gray-700">
                    Enable Like/Follow boost to increase visibility
                  </label>
                </div>
              </div>
            </div>

            {/* Facebook Settings */}
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <span className="text-blue-500 mr-2 text-xl">f</span>
                  <h3 className="font-semibold text-gray-800">Facebook</h3>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={platformSettings.facebook.enabled}
                    onChange={(e) => handlePlatformSettingChange("facebook", "enabled", e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              <div className={`space-y-3 ${!platformSettings.facebook.enabled ? "opacity-50 pointer-events-none" : ""}`}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Report Delay (seconds)</label>
                  <input
                    type="number"
                    min="1"
                    max="60"
                    value={platformSettings.facebook.delay}
                    onChange={(e) => handlePlatformSettingChange("facebook", "delay", parseInt(e.target.value) || 30)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Accounts in Rotation</label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={platformSettings.facebook.accounts}
                    onChange={(e) => handlePlatformSettingChange("facebook", "accounts", parseInt(e.target.value) || 10)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="commentBoost"
                    checked={platformSettings.facebook.commentBoost}
                    onChange={(e) => handlePlatformSettingChange("facebook", "commentBoost", e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="commentBoost" className="ml-2 text-sm text-gray-700">
                    Enable Comment/Share boost to trigger review
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Control Panel */}
      <div className="bg-white p-6 rounded-xl shadow">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">Control Panel</h2>
          <div className="flex items-center">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
              isRunning ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
            }`}>
              <span className={`w-2 h-2 rounded-full mr-2 ${isRunning ? "bg-green-500 animate-pulse" : "bg-gray-500"}`} />
              {isRunning ? "Running" : "Idle"}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={handleStart}
            disabled={isRunning}
            className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all ${
              isRunning
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-green-600 text-white hover:bg-green-700 shadow-lg hover:shadow-xl"
            }`}
          >
            <FiPlay className="mr-2" />
            Start Reporting
          </button>
          <button
            onClick={handleStop}
            disabled={!isRunning}
            className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all ${
              !isRunning
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-red-600 text-white hover:bg-red-700 shadow-lg hover:shadow-xl"
            }`}
          >
            <FiPause className="mr-2" />
            Stop Reporting
          </button>
        </div>
      </div>

      {/* Stats Preview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl shadow">
          <div className="flex items-center mb-2">
            <FiTrendingUp className="mr-2 text-blue-600" />
            <h3 className="font-semibold text-gray-800">Reports Sent</h3>
          </div>
          <p className="text-3xl font-bold text-gray-800">0</p>
          <p className="text-sm text-gray-500">Session</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <div className="flex items-center mb-2">
            <FiShield className="mr-2 text-green-600" />
            <h3 className="font-semibold text-gray-800">Success Rate</h3>
          </div>
          <p className="text-3xl font-bold text-gray-800">--%</p>
          <p className="text-sm text-gray-500">N/A</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <div className="flex items-center mb-2">
            <FiLock className="mr-2 text-gray-600" />
            <h3 className="font-semibold text-gray-800">Mode</h3>
          </div>
          <p className="text-xl font-bold text-gray-800">{currentModeConfig.label}</p>
          <p className="text-sm text-gray-500">Active Configuration</p>
        </div>
      </div>
    </div>
  );
}
