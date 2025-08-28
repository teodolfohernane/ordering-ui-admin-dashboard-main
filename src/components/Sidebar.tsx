import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ShoppingCart, 
  Users, 
  Utensils, 
  Settings, 
  X,
  ChevronLeft,
  ChevronRight,
  User,
  Bell,
  MessageSquare,
  FileText,
  Home
} from 'lucide-react';

interface NavCategory {
  title: string;
  items: NavItem[];
}

interface NavItem {
  name: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  color?: string;
}

const navCategories: NavCategory[] = [
  {
    title: 'SYSTEM MANAGEMENT',
    items: [
      { name: 'Dashboard', path: '/', icon: Home, color: 'text-primary-600' }
    ]
  },
  {
    title: 'OPERATIONS',
    items: [
      { name: 'Orders', path: '/orders', icon: ShoppingCart, color: 'text-orange-500' },
      { name: 'Customers', path: '/customers', icon: Users, color: 'text-blue-500' },
      { name: 'Menu', path: '/menu', icon: Utensils, color: 'text-purple-500' },
      { name: 'Inventory', path: '/inventory', icon: FileText, color: 'text-green-500' },
      { name: 'Delivery', path: '/delivery', icon: ShoppingCart, color: 'text-red-500' }
    ]
  },
  {
    title: 'COMMUNICATION',
    items: [
      { name: 'Messages', path: '/messages', icon: MessageSquare, color: 'text-gray-500' },
      { name: 'Reports', path: '/reports', icon: FileText, color: 'text-orange-500' },
      { name: 'Notifications', path: '/notifications', icon: Bell, color: 'text-red-500' },
      { name: 'Feedback', path: '/feedback', icon: MessageSquare, color: 'text-blue-500' }
    ]
  },
  {
    title: 'OTHERS',
    items: [
      { name: 'Backup', path: '/backup', icon: FileText, color: 'text-green-500' },
      { name: 'Logs', path: '/logs', icon: FileText, color: 'text-red-500' }
    ]
  },
  {
    title: 'ACCOUNT',
    items: [
      { name: 'Settings', path: '/settings', icon: Settings, color: 'text-purple-500' },
      { name: 'Profile', path: '/profile', icon: User, color: 'text-purple-500' },
      { name: 'Security', path: '/security', icon: Settings, color: 'text-red-500' },
      { name: 'Preferences', path: '/preferences', icon: Settings, color: 'text-blue-500' }
    ]
  }
];

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle }) => {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <>
      <div className={`fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden ${isOpen ? 'block' : 'hidden'}`} onClick={onToggle} />
      
      <div className={`fixed left-0 top-0 h-screen glass-effect border-r border-gray-200/50 dark:border-gray-700/50 z-50 transition-all duration-500 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 ${isCollapsed ? 'w-16' : 'w-64'}`}>
        
        {/* Top Section - Logo and User */}
        <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 p-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-blue-500/10"></div>
          <div className="relative flex flex-col items-center space-y-6">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">FT</span>
              </div>
              {!isCollapsed && (
                <h1 className="text-white font-bold text-xl bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Food Transport
                </h1>
              )}
            </div>
            
            {/* User Avatar */}
            <div className="relative group">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-blue-100 rounded-2xl flex items-center justify-center border-4 border-white/20 shadow-xl transition-all duration-300 group-hover:scale-110">
                <User className="w-8 h-8 text-primary-600" />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-blue-400 to-primary-400 rounded-full border-3 border-white shadow-lg animate-pulse"></div>
            </div>
            
            {/* User Role */}
            {!isCollapsed && (
              <div className="text-center">
                <p className="text-white font-semibold text-sm">Admin User</p>
                <p className="text-gray-300 text-xs">Administrator</p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Section - Navigation */}
        <div className="flex-1 overflow-y-auto sidebar-scrollbar" style={{ maxHeight: 'calc(100vh - 240px)' }}>
          <nav className="p-6 space-y-8">
            {navCategories.map((category) => (
              <div key={category.title}>
                {!isCollapsed && (
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 px-2">
                    {category.title}
                  </h3>
                )}
                <div className="space-y-2">
                  {category.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    
                    return (
                      <Link
                        key={item.name}
                        to={item.path}
                        className={`nav-item ${
                          isActive ? 'nav-item-active' : ''
                        }`}
                        onClick={() => {
                          if (window.innerWidth < 1024) {
                            onToggle();
                          }
                        }}
                      >
                        <div className={`p-2 rounded-xl ${isActive ? 'bg-white/20' : 'bg-gray-100/50 dark:bg-gray-700/50'}`}>
                          <Icon className={`w-5 h-5 flex-shrink-0 ${item.color}`} />
                        </div>
                        {!isCollapsed && (
                          <span className={`font-medium ${isActive ? 'text-primary-700 dark:text-primary-300' : 'text-gray-700 dark:text-gray-300'}`}>
                            {item.name}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* Collapse Toggle Button */}
        <div className="p-6 border-t border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
          <button
            onClick={toggleCollapse}
            className="w-full p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 lg:block hidden group"
          >
            <div className="flex items-center justify-center space-x-2 group-hover:scale-105 transition-transform duration-300">
              {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </div>
          </button>
          <button
            onClick={onToggle}
            className="w-full p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 lg:hidden group"
          >
            <X className="w-5 h-5 mx-auto group-hover:scale-110 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
