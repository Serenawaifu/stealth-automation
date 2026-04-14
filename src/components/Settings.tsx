import { useState, useCallback, useMemo } from "react";
import { FiKey, FiSave, FiCheckCircle, FiXCircle } from "react-icons/fi";
import Select from "react-select";
import { toast } from "react-hot-toast";
import { proxySchema, captchaSchema } from "@/schemas/settingsSchema";

// Proxy provider options
const PROXY_OPTIONS = [
  { value: "luminati", label: "Luminati (Residential)" },
  { value: "smartproxy", label: "Smartproxy (Residential)" },
  { value: "tor", label: "Tor Network" },
] as const;

// CAPTCHA solver options
const CAPTCHA_OPTIONS = [
  { value: "2captcha", label: "2Captcha" },
  { value: "anti-captcha", label: "Anti-Captcha" },
] as const;

type ProxyProvider = typeof PROXY_OPTIONS[number]["value"];
type CaptchaService = typeof CAPTCHA_OPTIONS[number]["value"];

interface ProxyFormState {
  provider: ProxyProvider;
  apiKey: string;
}

interface CaptchaFormState {
  service: CaptchaService;
  apiKey: string;
}

// Custom styles for react-select
const selectStyles = {
  control: (provided: Record<string, unknown>) => ({
    ...provided,
    borderRadius: "0.5rem",
    borderColor: "#d1d5db",
    padding: "2px",
    "&:hover": {
      borderColor: "#9ca3af",
    },
  }),
  option: (provided: Record<string, unknown>, state: { isSelected: boolean }) => ({
    ...provided,
    backgroundColor: state.isSelected ? "#3b82f6" : "#fff",
    color: state.isSelected ? "#fff" : "#374151",
    "&:hover": {
      backgroundColor: state.isSelected ? "#2563eb" : "#f3f4f6",
    },
  }),
};

export default function Settings() {
  const [proxySettings, setProxySettings] = useState<ProxyFormState>({
    provider: "luminati",
    apiKey: "",
  });

  const [captchaSettings, setCaptchaSettings] = useState<CaptchaFormState>({
    service: "2captcha",
    apiKey: "",
  });

  const [proxyErrors, setProxyErrors] = useState<string[]>([]);
  const [captchaErrors, setCaptchaErrors] = useState<string[]>([]);
  const [proxyTouched, setProxyTouched] = useState(false);
  const [captchaTouched, setCaptchaTouched] = useState(false);

  // Validate proxy settings
  const validateProxy = useCallback((data: ProxyFormState) => {
    try {
      proxySchema.parse(data);
      setProxyErrors([]);
      return true;
    } catch (error) {
      if (error instanceof Error && "errors" in error) {
        const errors = (error as { errors: { message: string }[] }).errors;
        setProxyErrors(errors.map((e) => e.message));
      }
      return false;
    }
  }, []);

  // Validate CAPTCHA settings
  const validateCaptcha = useCallback((data: CaptchaFormState) => {
    try {
      captchaSchema.parse(data);
      setCaptchaErrors([]);
      return true;
    } catch (error) {
      if (error instanceof Error && "errors" in error) {
        const errors = (error as { errors: { message: string }[] }).errors;
        setCaptchaErrors(errors.map((e) => e.message));
      }
      return false;
    }
  }, []);

  // Handle proxy change
  const handleProxyChange = useCallback((field: keyof ProxyFormState, value: string) => {
    setProxySettings((prev) => ({ ...prev, [field]: value }));
    if (proxyTouched) {
      validateProxy({ ...proxySettings, [field]: value });
    }
  }, [proxySettings, proxyTouched, validateProxy]);

  // Handle CAPTCHA change
  const handleCaptchaChange = useCallback((field: keyof CaptchaFormState, value: string) => {
    setCaptchaSettings((prev) => ({ ...prev, [field]: value }));
    if (captchaTouched) {
      validateCaptcha({ ...captchaSettings, [field]: value });
    }
  }, [captchaSettings, captchaTouched, validateCaptcha]);

  // Handle proxy blur
  const handleProxyBlur = useCallback(() => {
    setProxyTouched(true);
    validateProxy(proxySettings);
  }, [proxySettings, validateProxy]);

  // Handle CAPTCHA blur
  const handleCaptchaBlur = useCallback(() => {
    setCaptchaTouched(true);
    validateCaptcha(captchaSettings);
  }, [captchaSettings, validateCaptcha]);

  // Save proxy settings
  const handleSaveProxy = useCallback(() => {
    setProxyTouched(true);
    if (validateProxy(proxySettings)) {
      toast.success("✅ Proxy settings saved successfully!");
      localStorage.setItem("proxySettings", JSON.stringify(proxySettings));
    } else {
      toast.error("❌ Please fix proxy settings errors.");
    }
  }, [proxySettings, validateProxy]);

  // Save CAPTCHA settings
  const handleSaveCaptcha = useCallback(() => {
    setCaptchaTouched(true);
    if (validateCaptcha(captchaSettings)) {
      toast.success("✅ CAPTCHA settings saved successfully!");
      localStorage.setItem("captchaSettings", JSON.stringify(captchaSettings));
    } else {
      toast.error("❌ Please fix CAPTCHA settings errors.");
    }
  }, [captchaSettings, validateCaptcha]);

  // Memoize options
  const proxyOptions = useMemo(() => PROXY_OPTIONS.map((opt) => ({ value: opt.value, label: opt.label })), []);
  const captchaOptions = useMemo(() => CAPTCHA_OPTIONS.map((opt) => ({ value: opt.value, label: opt.label })), []);

  // Memoize selected values
  const selectedProxyOption = useMemo(
    () => proxyOptions.find((opt) => opt.value === proxySettings.provider) || proxyOptions[0],
    [proxyOptions, proxySettings.provider]
  );

  const selectedCaptchaOption = useMemo(
    () => captchaOptions.find((opt) => opt.value === captchaSettings.service) || captchaOptions[0],
    [captchaOptions, captchaSettings.service]
  );

  return (
    <div className="space-y-6">
      {/* Proxy Settings */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Proxy Settings</h2>
        <p className="text-sm text-gray-600 mb-6">
          Configure residential proxies to avoid IP bans. Luminati and Smartproxy offer residential proxies with high success rates.
        </p>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Proxy Provider</label>
            <Select
              options={proxyOptions}
              value={selectedProxyOption}
              onChange={(option) => option && handleProxyChange("provider", option.value)}
              styles={selectStyles}
              aria-label="Proxy Provider"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              API Key <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <FiKey className="absolute left-3 top-3 text-gray-400" />
              <input
                type="password"
                className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  proxyErrors.length > 0 ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Enter proxy API key"
                value={proxySettings.apiKey}
                onChange={(e) => handleProxyChange("apiKey", e.target.value)}
                onBlur={handleProxyBlur}
                aria-invalid={proxyErrors.length > 0}
              />
            </div>
            {proxyErrors.length > 0 && (
              <div className="mt-2 flex items-center text-red-500 text-sm">
                <FiXCircle className="mr-1" />
                {proxyErrors[0]}
              </div>
            )}
          </div>
        </div>
        <button
          onClick={handleSaveProxy}
          className="mt-4 flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <FiSave className="mr-2" />
          Save Proxy Settings
        </button>
      </div>

      {/* CAPTCHA Solver */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold text-gray-800 mb-4">CAPTCHA Solver</h2>
        <p className="text-sm text-gray-600 mb-6">
          Configure a CAPTCHA solving service to bypass anti-bot checks. 2Captcha and Anti-Captcha offer reliable solvers with 95%+ success rates.
        </p>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Solver Service</label>
            <Select
              options={captchaOptions}
              value={selectedCaptchaOption}
              onChange={(option) => option && handleCaptchaChange("service", option.value)}
              styles={selectStyles}
              aria-label="CAPTCHA Solver Service"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              API Key <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <FiKey className="absolute left-3 top-3 text-gray-400" />
              <input
                type="password"
                className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  captchaErrors.length > 0 ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Enter CAPTCHA API key"
                value={captchaSettings.apiKey}
                onChange={(e) => handleCaptchaChange("apiKey", e.target.value)}
                onBlur={handleCaptchaBlur}
                aria-invalid={captchaErrors.length > 0}
              />
            </div>
            {captchaErrors.length > 0 && (
              <div className="mt-2 flex items-center text-red-500 text-sm">
                <FiXCircle className="mr-1" />
                {captchaErrors[0]}
              </div>
            )}
          </div>
        </div>
        <button
          onClick={handleSaveCaptcha}
          className="mt-4 flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <FiSave className="mr-2" />
          Save CAPTCHA Settings
        </button>
      </div>

      {/* Status Card */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl shadow text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold">Configuration Status</h3>
            <p className="text-sm text-blue-100 mt-1">All services configured and ready.</p>
          </div>
          <div className="flex items-center text-green-300">
            <FiCheckCircle className="mr-2 text-xl" />
            <span className="font-medium">Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
}
