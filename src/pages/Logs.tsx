import React, { useState } from 'react';
import { FileText, AlertTriangle, Info, XCircle, CheckCircle, Search, Filter, Download } from 'lucide-react';
import Card from '../components/Card';

interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error' | 'success';
  message: string;
  source: 'system' | 'database' | 'api' | 'user';
  details?: string;
}

const dummyLogs: LogEntry[] = [
  {
    id: '1',
    timestamp: '2024-01-15 14:30:25',
    level: 'info',
    message: 'System backup completed successfully',
    source: 'system',
    details: 'Backup size: 2.5GB, Duration: 15 minutes'
  },
  {
    id: '2',
    timestamp: '2024-01-15 14:28:10',
    level: 'success',
    message: 'Order #ORD001 payment processed',
    source: 'api',
    details: 'Payment method: Credit Card, Amount: $45.99'
  },
  {
    id: '3',
    timestamp: '2024-01-15 14:25:45',
    level: 'warning',
    message: 'Low disk space detected',
    source: 'system',
    details: 'Available space: 2.1GB (10% remaining)'
  },
  {
    id: '4',
    timestamp: '2024-01-15 14:22:30',
    level: 'error',
    message: 'Database connection failed',
    source: 'database',
    details: 'Connection timeout after 30 seconds'
  },
  {
    id: '5',
    timestamp: '2024-01-15 14:20:15',
    level: 'info',
    message: 'User login successful',
    source: 'user',
    details: 'User: admin@foodtransport.com, IP: 192.168.1.100'
  },
  {
    id: '6',
    timestamp: '2024-01-15 14:18:50',
    level: 'success',
    message: 'New order received',
    source: 'api',
    details: 'Order #ORD002 from customer: john.smith@email.com'
  },
  {
    id: '7',
    timestamp: '2024-01-15 14:15:20',
    level: 'warning',
    message: 'High CPU usage detected',
    source: 'system',
    details: 'CPU usage: 85%, Memory usage: 72%'
  },
  {
    id: '8',
    timestamp: '2024-01-15 14:12:05',
    level: 'error',
    message: 'Payment gateway timeout',
    source: 'api',
    details: 'Gateway: Stripe, Timeout: 60 seconds'
  }
];

const Logs: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedSource, setSelectedSource] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showDetails, setShowDetails] = useState<string | null>(null);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'success': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'warning': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'error': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'info': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'success': return <CheckCircle className="w-4 h-4" />;
      case 'warning': return <AlertTriangle className="w-4 h-4" />;
      case 'error': return <XCircle className="w-4 h-4" />;
      case 'info': return <Info className="w-4 h-4" />;
      default: return <Info className="w-4 h-4" />;
    }
  };

  const filteredLogs = dummyLogs.filter(log => {
    const matchesLevel = selectedLevel === 'all' || log.level === selectedLevel;
    const matchesSource = selectedSource === 'all' || log.source === selectedSource;
    const matchesSearch = log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.details?.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesLevel && matchesSource && matchesSearch;
  });

  const totalLogs = dummyLogs.length;
  const errorLogs = dummyLogs.filter(log => log.level === 'error').length;
  const warningLogs = dummyLogs.filter(log => log.level === 'warning').length;
  const infoLogs = dummyLogs.filter(log => log.level === 'info').length;

  return (
    <div className="p-8 space-y-8 gradient-bg min-h-screen">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          System Logs
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">Monitor system activity and troubleshoot issues</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Logs</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalLogs}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Errors</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{errorLogs}</p>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900 rounded-lg">
              <XCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Warnings</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{warningLogs}</p>
            </div>
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Info</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{infoLogs}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <Info className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Log Entries</h2>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Levels</option>
              <option value="info">Info</option>
              <option value="success">Success</option>
              <option value="warning">Warning</option>
              <option value="error">Error</option>
            </select>
            <select
              value={selectedSource}
              onChange={(e) => setSelectedSource(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Sources</option>
              <option value="system">System</option>
              <option value="database">Database</option>
              <option value="api">API</option>
              <option value="user">User</option>
            </select>
            <button className="btn-secondary flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Export Logs</span>
            </button>
          </div>
        </div>

        {/* Logs List */}
        <div className="space-y-2">
          {filteredLogs.map((log) => (
            <div
              key={log.id}
              className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getLevelColor(log.level)}`}>
                    {getLevelIcon(log.level)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-1">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {log.message}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${getLevelColor(log.level)}`}>
                        {log.level}
                      </span>
                      <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full">
                        {log.source}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                      {log.timestamp}
                    </p>
                    {log.details && (
                      <div>
                        <button
                          onClick={() => setShowDetails(showDetails === log.id ? null : log.id)}
                          className="text-xs text-primary-600 dark:text-primary-400 hover:underline"
                        >
                          {showDetails === log.id ? 'Hide Details' : 'Show Details'}
                        </button>
                        {showDetails === log.id && (
                          <div className="mt-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <p className="text-xs text-gray-700 dark:text-gray-300 font-mono">
                              {log.details}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {filteredLogs.length === 0 && (
            <div className="text-center py-8">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No logs found</h3>
              <p className="text-gray-500 dark:text-gray-400">Try adjusting your filters or search terms</p>
            </div>
          )}
        </div>
      </Card>

      {/* Log Analysis */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Log Analysis</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">Most Common Errors</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Database connection issues</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900 dark:text-white">15</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Last 24h</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">System Warnings</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Low disk space alerts</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900 dark:text-white">8</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Last 24h</p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">API Response Time</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Average response time</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900 dark:text-white">245ms</p>
                <p className="text-xs text-green-600">Good</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">Active Sessions</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Current user sessions</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900 dark:text-white">23</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Users online</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Logs;

