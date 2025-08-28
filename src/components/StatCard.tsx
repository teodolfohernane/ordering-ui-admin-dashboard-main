import React from 'react';
import { LucideIcon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  change?: string;
  changeType?: 'positive' | 'negative';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, change, changeType }) => {
  const { colorTheme } = useTheme();
  
  const getIconBgColor = () => {
    switch (colorTheme) {
      case 'light-brown':
        return 'bg-gradient-to-br from-amber-100 to-orange-200';
      case 'light-green':
        return 'bg-gradient-to-br from-green-100 to-emerald-200';
      case 'light-blue':
        return 'bg-gradient-to-br from-blue-100 to-cyan-200';
      default:
        return 'bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800';
    }
  };

  const getIconColor = () => {
    switch (colorTheme) {
      case 'light-brown':
        return 'text-amber-600';
      case 'light-green':
        return 'text-green-600';
      case 'light-blue':
        return 'text-blue-600';
      default:
        return 'text-primary-600 dark:text-primary-400';
    }
  };

  return (
    <div className="stat-card group">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
          <p className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            {value}
          </p>
          {change && (
            <div className="flex items-center space-x-1">
              <div className={`w-2 h-2 rounded-full ${changeType === 'positive' ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <p className={`text-sm font-medium ${changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                {change}
              </p>
            </div>
          )}
        </div>
        <div className={`p-4 ${getIconBgColor()} rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
          <Icon className={`w-8 h-8 ${getIconColor()}`} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
