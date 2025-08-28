import React from 'react';
import { User, Shield, Bell, Palette, Check } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeOption {
  id: string;
  name: string;
  description: string;
  gradient: string;
  preview: string;
}

const themeOptions: ThemeOption[] = [
  {
    id: 'dark',
    name: 'Dark',
    description: 'Classic dark theme',
    gradient: 'from-gray-900 to-gray-800',
    preview: 'bg-gray-900'
  },
  {
    id: 'light-brown',
    name: 'Light Brown',
    description: 'Warm brown tones',
    gradient: 'from-amber-50 to-orange-100',
    preview: 'bg-gradient-to-br from-amber-50 to-orange-100'
  },
  {
    id: 'light-green',
    name: 'Light Green Gradient',
    description: 'Fresh green gradient',
    gradient: 'from-green-50 to-emerald-100',
    preview: 'bg-gradient-to-br from-green-50 to-emerald-100'
  },
  {
    id: 'light-blue',
    name: 'Light Blue',
    description: 'Cool blue tones',
    gradient: 'from-blue-50 to-cyan-100',
    preview: 'bg-gradient-to-br from-blue-50 to-cyan-100'
  }
];

const Settings: React.FC = () => {
  const { colorTheme, setColorTheme } = useTheme();

  return (
    <div className="p-8 space-y-8 gradient-bg min-h-screen">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          Settings
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">Manage your account settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Account Settings */}
        <div className="card p-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="p-3 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 rounded-xl">
              <User className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <h2 className="text-xl font-semibold">Account Settings</h2>
          </div>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Display Name
              </label>
              <input
                type="text"
                defaultValue="Admin User"
                className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Email
              </label>
              <input
                type="email"
                defaultValue="admin@foodtransport.com"
                className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
              />
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="card p-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="p-3 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 rounded-xl">
              <Shield className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <h2 className="text-xl font-semibold">Security</h2>
          </div>
          <div className="space-y-4">
            <button className="btn-secondary w-full">Change Password</button>
            <button className="btn-secondary w-full">Enable Two-Factor Authentication</button>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="card p-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="p-3 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 rounded-xl">
              <Bell className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <h2 className="text-xl font-semibold">Notifications</h2>
          </div>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Email Notifications</span>
                <p className="text-xs text-gray-500 dark:text-gray-400">Receive updates via email</p>
              </div>
              <button className="w-14 h-7 bg-primary-600 rounded-full relative transition-all duration-300 hover:bg-primary-700">
                <div className="w-5 h-5 bg-white rounded-full absolute top-1 right-1 shadow-lg transition-transform duration-300"></div>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Push Notifications</span>
                <p className="text-xs text-gray-500 dark:text-gray-400">Real-time notifications</p>
              </div>
              <button className="w-14 h-7 bg-gray-300 dark:bg-gray-600 rounded-full relative transition-all duration-300 hover:bg-gray-400 dark:hover:bg-gray-500">
                <div className="w-5 h-5 bg-white rounded-full absolute top-1 left-1 shadow-lg transition-transform duration-300"></div>
              </button>
            </div>
          </div>
        </div>

        {/* UI Color Theme Settings */}
        <div className="card p-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="p-3 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 rounded-xl">
              <Palette className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <h2 className="text-xl font-semibold">UI Color Theme</h2>
          </div>
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Choose your preferred color theme for the interface
            </p>
            <div className="grid grid-cols-2 gap-4">
              {themeOptions.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => setColorTheme(theme.id as any)}
                  className={`relative p-4 rounded-2xl border-2 transition-all duration-300 hover:scale-105 ${
                    colorTheme === theme.id
                      ? 'border-primary-500 shadow-lg'
                      : 'border-gray-200 dark:border-gray-600 hover:border-primary-300'
                  }`}
                >
                  <div className={`w-full h-16 rounded-xl mb-3 ${theme.preview}`}></div>
                  <div className="text-left">
                    <h3 className="font-medium text-gray-900 dark:text-white text-sm">{theme.name}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{theme.description}</p>
                  </div>
                  {colorTheme === theme.id && (
                    <div className="absolute top-2 right-2 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
