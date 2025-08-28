import React, { useState } from 'react';
import { Shield, Lock, Users, Eye, EyeOff, Key, AlertTriangle, CheckCircle, Clock, UserCheck } from 'lucide-react';
import Card from '../components/Card';

interface SecurityEvent {
  id: string;
  type: 'login' | 'logout' | 'failed_login' | 'password_change' | 'permission_change';
  user: string;
  ip: string;
  timestamp: string;
  status: 'success' | 'warning' | 'error';
  details: string;
}

interface Permission {
  id: string;
  name: string;
  description: string;
  category: 'orders' | 'customers' | 'inventory' | 'reports' | 'settings';
  granted: boolean;
}

const dummySecurityEvents: SecurityEvent[] = [
  {
    id: '1',
    type: 'login',
    user: 'admin@foodtransport.com',
    ip: '192.168.1.100',
    timestamp: '2024-01-15 14:30:25',
    status: 'success',
    details: 'Successful login from desktop browser'
  },
  {
    id: '2',
    type: 'failed_login',
    user: 'unknown@email.com',
    ip: '203.45.67.89',
    timestamp: '2024-01-15 14:25:10',
    status: 'error',
    details: 'Failed login attempt - invalid credentials'
  },
  {
    id: '3',
    type: 'password_change',
    user: 'admin@foodtransport.com',
    ip: '192.168.1.100',
    timestamp: '2024-01-15 13:45:30',
    status: 'success',
    details: 'Password changed successfully'
  },
  {
    id: '4',
    type: 'permission_change',
    user: 'manager@foodtransport.com',
    ip: '192.168.1.101',
    timestamp: '2024-01-15 12:20:15',
    status: 'warning',
    details: 'User permissions modified - added inventory access'
  },
  {
    id: '5',
    type: 'logout',
    user: 'admin@foodtransport.com',
    ip: '192.168.1.100',
    timestamp: '2024-01-15 11:30:45',
    status: 'success',
    details: 'User logged out successfully'
  }
];

const dummyPermissions: Permission[] = [
  {
    id: '1',
    name: 'View Orders',
    description: 'Can view all orders and order details',
    category: 'orders',
    granted: true
  },
  {
    id: '2',
    name: 'Edit Orders',
    description: 'Can modify order status and details',
    category: 'orders',
    granted: true
  },
  {
    id: '3',
    name: 'Delete Orders',
    description: 'Can delete orders from the system',
    category: 'orders',
    granted: false
  },
  {
    id: '4',
    name: 'View Customers',
    description: 'Can view customer information',
    category: 'customers',
    granted: true
  },
  {
    id: '5',
    name: 'Edit Customers',
    description: 'Can modify customer details',
    category: 'customers',
    granted: true
  },
  {
    id: '6',
    name: 'Manage Inventory',
    description: 'Can add, edit, and delete inventory items',
    category: 'inventory',
    granted: true
  },
  {
    id: '7',
    name: 'View Reports',
    description: 'Can access all system reports',
    category: 'reports',
    granted: true
  },
  {
    id: '8',
    name: 'System Settings',
    description: 'Can modify system configuration',
    category: 'settings',
    granted: false
  }
];

const Security: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [permissions, setPermissions] = useState<Permission[]>(dummyPermissions);

  const getEventStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'warning': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'error': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'login': return <UserCheck className="w-4 h-4" />;
      case 'logout': return <UserCheck className="w-4 h-4" />;
      case 'failed_login': return <AlertTriangle className="w-4 h-4" />;
      case 'password_change': return <Key className="w-4 h-4" />;
      case 'permission_change': return <Shield className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const togglePermission = (id: string) => {
    setPermissions(prev => 
      prev.map(permission => 
        permission.id === id 
          ? { ...permission, granted: !permission.granted }
          : permission
      )
    );
  };

  const filteredPermissions = selectedCategory === 'all' 
    ? permissions 
    : permissions.filter(permission => permission.category === selectedCategory);

  const totalEvents = dummySecurityEvents.length;
  const successEvents = dummySecurityEvents.filter(event => event.status === 'success').length;
  const warningEvents = dummySecurityEvents.filter(event => event.status === 'warning').length;
  const errorEvents = dummySecurityEvents.filter(event => event.status === 'error').length;

  return (
    <div className="p-8 space-y-8 gradient-bg min-h-screen">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          Security Center
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">Manage system security and access controls</p>
      </div>

      {/* Security Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Events</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalEvents}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Successful</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{successEvents}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Warnings</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{warningEvents}</p>
            </div>
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Errors</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{errorEvents}</p>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Security Events */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Recent Security Events</h2>
          <div className="space-y-4">
            {dummySecurityEvents.map((event) => (
              <div
                key={event.id}
                className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getEventStatusColor(event.status)}`}>
                    {getEventIcon(event.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {event.type.replace('_', ' ').toUpperCase()}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${getEventStatusColor(event.status)}`}>
                        {event.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      {event.details}
                    </p>
                    <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                      <span>{event.user}</span>
                      <span>{event.ip}</span>
                      <span>{event.timestamp}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Access Control */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Access Control</h2>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              <option value="orders">Orders</option>
              <option value="customers">Customers</option>
              <option value="inventory">Inventory</option>
              <option value="reports">Reports</option>
              <option value="settings">Settings</option>
            </select>
          </div>
          <div className="space-y-4">
            {filteredPermissions.map((permission) => (
              <div
                key={permission.id}
                className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
              >
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                    {permission.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {permission.description}
                  </p>
                </div>
                <button
                  onClick={() => togglePermission(permission.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    permission.granted
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                  }`}
                >
                  {permission.granted ? 'Granted' : 'Denied'}
                </button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Security Settings */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Security Settings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <Lock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white">Two-Factor Authentication</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Add extra security to your account</p>
                </div>
              </div>
              <button className="btn-secondary">Enable</button>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                  <Eye className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white">Login Notifications</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Get notified of new logins</p>
                </div>
              </div>
              <button className="btn-secondary">Configure</button>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                  <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white">Session Management</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Manage active sessions</p>
                </div>
              </div>
              <button className="btn-secondary">Manage</button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
                  <Key className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white">Password Policy</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Configure password requirements</p>
                </div>
              </div>
              <button className="btn-secondary">Configure</button>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white">Failed Login Attempts</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Configure lockout settings</p>
                </div>
              </div>
              <button className="btn-secondary">Configure</button>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-lg">
                  <Shield className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white">IP Whitelist</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Restrict access to specific IPs</p>
                </div>
              </div>
              <button className="btn-secondary">Manage</button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Security;

