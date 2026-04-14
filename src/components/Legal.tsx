import { FiAlertTriangle, FiShield, FiLock, FiExternalLink, FiCheckCircle } from "react-icons/fi";

const HOTLINES = [
  {
    name: "NCMEC (National Center for Missing & Exploited Children)",
    country: "United States",
    url: "https://www.missingkids.org/get-help-now/cybertipline",
    description: "Report child sexual exploitation imagery.",
  },
  {
    name: "INHOPE",
    country: "International",
    url: "https://www.inhope.org/",
    description: "Report illegal content across borders.",
  },
  {
    name: "National Crime Agency (NCA)",
    country: "United Kingdom",
    url: "https://www.nationalcrimeagency.gov.uk/",
    description: "Report child sexual exploitation.",
  },
  {
    name: "Europol",
    country: "European Union",
    url: "https://www.europol.europa.eu/report-a-crime",
    description: "Report crime to European law enforcement.",
  },
  {
    name: "Australian Federal Police",
    country: "Australia",
    url: "https://www.afp.gov.au/",
    description: "Report child exploitation.",
  },
  {
    name: "Police Nationale (France)",
    country: "France",
    url: "https://www.pre-plainte-en-ligne.gouv.fr/",
    description: "Report cybercrime.",
  },
];

const DISCLAIMERS = [
  {
    title: "Ethical Use Only",
    icon: FiShield,
    description: "This tool is designed for reporting illegal content such as child sexual abuse material (CSAM), terrorism, and hate speech. Any misuse for harassment, false reporting, or illegal activities is strictly prohibited.",
    color: "text-red-600 bg-red-50 border-red-200",
  },
  {
    title: "Legal Compliance",
    icon: FiLock,
    description: "Users must comply with local laws and regulations regarding online reporting. Familiarize yourself with the legal framework in your jurisdiction before use.",
    color: "text-yellow-600 bg-yellow-50 border-yellow-200",
  },
  {
    title: "No Warranties",
    icon: FiAlertTriangle,
    description: "This tool is provided 'as is' without warranties of any kind. The developers are not liable for any damages arising from its use.",
    color: "text-blue-600 bg-blue-50 border-blue-200",
  },
];

export default function Legal() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500 to-red-600 p-6 rounded-xl shadow text-white">
        <div className="flex items-center">
          <FiAlertTriangle className="mr-3 text-3xl" />
          <div>
            <h2 className="text-2xl font-bold">Legal Disclaimer & Hotlines</h2>
            <p className="text-sm text-red-100 mt-1">
              For ethical reporting only. If you encounter CSAM, report it immediately to the appropriate authorities.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimers */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Terms & Conditions</h3>
        <div className="space-y-4">
          {DISCLAIMERS.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className={`p-4 rounded-lg border ${item.color}`}
              >
                <div className="flex items-start">
                  <Icon className="mr-3 flex-shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h4 className="font-semibold text-gray-800">{item.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reporting Hotlines */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <FiShield className="mr-2 text-blue-600" />
          Reporting Hotlines
        </h3>
        <p className="text-sm text-gray-600 mb-6">
          If you encounter illegal content, report it to the appropriate authorities using the hotlines below. These organizations work 24/7 to respond to reports.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {HOTLINES.map((hotline, index) => (
            <a
              key={index}
              href={hotline.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all group"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                    {hotline.name}
                  </h4>
                  <span className="inline-block px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-600 rounded mt-1">
                    {hotline.country}
                  </span>
                  <p className="text-sm text-gray-500 mt-2">{hotline.description}</p>
                </div>
                <FiExternalLink className="text-gray-400 group-hover:text-blue-500 transition-colors flex-shrink-0 ml-2" />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Agreement Checkbox */}
      <div className="bg-white p-6 rounded-xl shadow">
        <div className="flex items-start p-4 border border-gray-200 rounded-lg">
          <FiCheckCircle className="mr-3 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-gray-800">Agreement to Terms</h4>
            <p className="text-sm text-gray-600 mt-1">
              By using this tool, you acknowledge that you have read, understood, and agree to the terms and conditions above. You confirm that you will use this tool only for ethical reporting purposes.
            </p>
          </div>
        </div>
      </div>

      {/* Data Privacy */}
      <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Data Privacy & Security</h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-start">
            <FiCheckCircle className="mr-2 text-green-600 flex-shrink-0 mt-0.5" />
            <span><strong>No Cloud Sync:</strong> All data stays offline and is never transmitted to external servers.</span>
          </li>
          <li className="flex items-start">
            <FiCheckCircle className="mr-2 text-green-600 flex-shrink-0 mt-0.5" />
            <span><strong>AES-256 Encryption:</strong> Local database is encrypted using AES-256 encryption.</span>
          </li>
          <li className="flex items-start">
            <FiCheckCircle className="mr-2 text-green-600 flex-shrink-0 mt-0.5" />
            <span><strong>Auto-Wipe:</strong> Logs are automatically cleared after 7 days.</span>
          </li>
          <li className="flex items-start">
            <FiCheckCircle className="mr-2 text-green-600 flex-shrink-0 mt-0.5" />
            <span><strong>No Telemetry:</strong> All analytics and crash reports are disabled.</span>
          </li>
          <li className="flex items-start">
            <FiCheckCircle className="mr-2 text-green-600 flex-shrink-0 mt-0.5" />
            <span><strong>Manual Updates:</strong> Updates must be applied manually to avoid backdoors.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
