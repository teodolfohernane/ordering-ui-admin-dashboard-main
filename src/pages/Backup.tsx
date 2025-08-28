import React, { useState } from 'react';
import { Download, Upload, Clock, CheckCircle, AlertCircle, Settings, Database, HardDrive } from 'lucide-react';
import Card from '../components/Card';

interface Backup {
  id: string;
  name: string;
  type: 'full' | 'incremental' | 'database';
  size: string;
  status: 'completed' | 'in-progress' | 'failed';
  timestamp: string;
  description: string;
}

const dummyBackups: Backup[] = [
  {
    id: '1',
    name: 'Full Backup - Jan 15, 2024',
    type: 'full',
    size: '2.5 GB',
    status: 'completed',
    timestamp: '2024-01-15 02:00 AM',
    description: 'Complete system backup including all data and configurations'
  },
  {
    id: '2',
    name: 'Database Backup - Jan 14, 2024',
    type: 'database',
    size: '850 MB',
    status: 'completed',
    timestamp: '2024-01-14 02:00 AM',
    description: 'Database backup with customer and order data'
  },
  {
    id: '3',
    name: 'Incremental Backup - Jan 13, 2024',
    type: 'incremental',
    size: '150 MB',
    status: 'completed',
    timestamp: '2024-01-13 02:00 AM',
    description: 'Incremental backup with changes since last full backup'
  },
  {
    id: '4',
    name: 'Full Backup - Jan 12, 2024',
    type: 'full',
    size: '2.3 GB',
    status: 'completed',
    timestamp: '2024-01-12 02:00 AM',
    description: 'Complete system backup including all data and configurations'
  },
  {
    id: '5',
    name: 'Database Backup - Jan 11, 2024',
    type: 'database',
    size: '820 MB',
    status: 'failed',
    timestamp: '2024-01-11 02:00 AM',
    description: 'Database backup failed due to insufficient storage'
  }
];

const Backup: React.FC = () => {
  const [selectedBackupType, setSelectedBackupType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'in-progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'failed': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'in-progress': return <Clock className="w-4 h-4" />;
      case 'failed': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'full': return <HardDrive className="w-4 h-4" />;
      case 'database': return <Database className="w-4 h-4" />;
      case 'incremental': return <Download className="w-4 h-4" />;
      default: return <Database className="w-4 h-4" />;
    }
  };

  const filteredBackups = dummyBackups.filter(backup => {
    const matchesType = selectedBackupType === 'all' || backup.type === selectedBackupType;
    const matchesStatus = selectedStatus === 'all' || backup.status === selectedStatus;
    return matchesType && matchesStatus;
  });

  const totalBackups = dummyBackups.length;
  const completedBackups = dummyBackups.filter(b => b.status === 'completed').length;
  const failedBackups = dummyBackups.filter(b => b.status === 'failed').length;
  const totalSize = dummyBackups.reduce((sum, backup) => {
    const size = parseFloat(backup.size.replace(' GB', '').replace(' MB', ''));
    return sum + (backup.size.includes('GB') ? size * 1024 : size);
  }, 0);

  return (
    <div className="p-8 space-y-8 gradient-bg min-h-screen">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          Backup & Restore
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">Manage system backups and data recovery</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Backups</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalBackups}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <Database className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Successful</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{completedBackups}</p>
              <p className="text-sm text-green-600">
                {((completedBackups / totalBackups) * 100).toFixed(1)}% success rate
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Failed</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{failedBackups}</p>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900 rounded-lg">
              <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Size</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{(totalSize / 1024).toFixed(1)} GB</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <HardDrive className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="btn-primary flex items-center justify-center space-x-2">
            <Download className="w-5 h-5" />
            <span>Create Full Backup</span>
          </button>
          <button className="btn-secondary flex items-center justify-center space-x-2">
            <Database className="w-5 h-5" />
            <span>Database Backup</span>
          </button>
          <button className="btn-secondary flex items-center justify-center space-x-2">
            <Upload className="w-5 h-5" />
            <span>Restore from Backup</span>
          </button>
        </div>
      </Card>

      {/* Backup History */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Backup History</h2>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <select
              value={selectedBackupType}
              onChange={(e) => setSelectedBackupType(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="full">Full Backup</option>
              <option value="database">Database Backup</option>
              <option value="incremental">Incremental Backup</option>
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="in-progress">In Progress</option>
              <option value="failed">Failed</option>
            </select>
            <button className="btn-secondary flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Backup Settings</span>
            </button>
          </div>
        </div>

        {/* Backup List */}
        <div className="space-y-4">
          {filteredBackups.map((backup) => (
            <div
              key={backup.id}
              className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                    {getTypeIcon(backup.type)}
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                      {backup.name}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {backup.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {backup.size}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {backup.timestamp}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(backup.status)}`}>
                      {getStatusIcon(backup.status)}
                      <span className="ml-1">{backup.status}</span>
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors" title="Download">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="p-1 text-gray-400 hover:text-green-600 transition-colors" title="Restore">
                      <Upload className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {filteredBackups.length === 0 && (
            <div className="text-center py-8">
              <Database className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No backups found</h3>
              <p className="text-gray-500 dark:text-gray-400">Try adjusting your filters or create a new backup</p>
            </div>
          )}
        </div>
      </Card>

      {/* Backup Schedule */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Backup Schedule</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">Full Backup</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Complete system backup</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900 dark:text-white">Weekly</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Sunday 2:00 AM</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">Database Backup</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Database only backup</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900 dark:text-white">Daily</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">2:00 AM</p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">Incremental Backup</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Changes since last backup</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900 dark:text-white">Daily</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">6:00 PM</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">Retention Policy</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Backup retention settings</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900 dark:text-white">30 days</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Auto cleanup</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Backup;

