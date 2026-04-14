import { FiUser, FiBell, FiSettings, FiHelpCircle, FiMenu } from "react-icons/fi";

interface HeaderProps {
  onToggleSidebar?: () => void;
}

export default function Header({ onToggleSidebar }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between" role="banner">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
          aria-label="Toggle sidebar"
        >
          <FiMenu />
        </button>
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Reporting Dashboard</h2>
          <p className="text-xs text-gray-500">Manage your reporting operations</p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* Help Button */}
        <button
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Help"
          title="Help & Documentation"
        >
          <FiHelpCircle />
        </button>

        {/* Notifications */}
        <button
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors relative"
          aria-label="Notifications"
          title="Notifications"
        >
          <FiBell />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* Settings */}
        <button
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Settings"
          title="Settings"
        >
          <FiSettings />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 ml-2 pl-4 border-l border-gray-200">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-gray-800">Admin User</p>
            <p className="text-xs text-gray-500">admin@example.com</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white shadow-md">
            <FiUser />
          </div>
        </div>
      </div>
    </header>
  );
}
