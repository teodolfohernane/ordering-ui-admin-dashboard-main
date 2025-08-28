import React, { useState } from 'react';
import { Menu, Search, Bell, User, LogOut } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onMenuToggle: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onMenuToggle }) => {
  const { colorTheme } = useTheme();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const getUserAvatarColor = () => {
    switch (colorTheme) {
      case 'light-brown':
        return 'bg-gradient-to-br from-amber-500 to-orange-600';
      case 'light-green':
        return 'bg-gradient-to-br from-green-500 to-emerald-600';
      case 'light-blue':
        return 'bg-gradient-to-br from-blue-500 to-cyan-600';
      default:
        return 'bg-gradient-to-br from-primary-500 to-primary-600';
    }
  };

  return (
    <nav className="glass-effect border-b border-gray-200/50 dark:border-gray-700/50 px-6 py-4 lg:px-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <button
            onClick={onMenuToggle}
            className="lg:hidden p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 group"
          >
            <Menu className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
          </button>
          
          <div className="relative hidden md:block">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search anything..."
              className="block w-80 pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent backdrop-blur-sm transition-all duration-300"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="relative p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 group">
            <Bell className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
            <span className="absolute top-2 right-2 block h-3 w-3 rounded-full bg-gradient-to-r from-red-400 to-red-500 shadow-lg animate-pulse"></span>
          </button>

          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 group"
            >
              <div className={`w-10 h-10 ${getUserAvatarColor()} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <User className="w-5 h-5 text-white" />
              </div>
              <span className="hidden md:block text-sm font-medium">Admin User</span>
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-3 w-56 glass-effect rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 py-2 z-50 backdrop-blur-md">
                <div className="px-4 py-3 border-b border-gray-200/50 dark:border-gray-700/50">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Admin User</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">admin@foodtransport.com</p>
                </div>
                <button className="w-full text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-3 transition-colors duration-200">
                  <User className="w-4 h-4" />
                  <span>Profile</span>
                </button>
                <button className="w-full text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-3 transition-colors duration-200">
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
