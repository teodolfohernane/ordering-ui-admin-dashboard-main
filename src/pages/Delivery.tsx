import React, { useState } from 'react';
import { Truck, MapPin, Clock, User, Package, CheckCircle, AlertCircle, XCircle, Navigation, Car } from 'lucide-react';
import Card from '../components/Card';

interface Delivery {
  id: string;
  orderId: string;
  customerName: string;
  address: string;
  driver: string;
  status: 'pending' | 'in-transit' | 'delivered' | 'failed';
  estimatedTime: string;
  actualTime?: string;
  items: string[];
  total: number;
  coordinates: { x: number; y: number };
}

const dummyDeliveries: Delivery[] = [
  {
    id: 'DEL001',
    orderId: 'ORD001',
    customerName: 'John Smith',
    address: '123 Main St, Downtown',
    driver: 'Mike Johnson',
    status: 'delivered',
    estimatedTime: '30 min',
    actualTime: '28 min',
    items: ['Pizza Margherita', 'Coke'],
    total: 25.99,
    coordinates: { x: 20, y: 30 }
  },
  {
    id: 'DEL002',
    orderId: 'ORD002',
    customerName: 'Sarah Wilson',
    address: '456 Oak Ave, Uptown',
    driver: 'Alex Brown',
    status: 'in-transit',
    estimatedTime: '45 min',
    items: ['Burger Combo', 'Fries'],
    total: 18.50,
    coordinates: { x: 70, y: 20 }
  },
  {
    id: 'DEL003',
    orderId: 'ORD003',
    customerName: 'David Lee',
    address: '789 Pine Rd, Suburb',
    driver: 'Chris Davis',
    status: 'pending',
    estimatedTime: '60 min',
    items: ['Pasta Carbonara', 'Garlic Bread'],
    total: 22.75,
    coordinates: { x: 80, y: 70 }
  },
  {
    id: 'DEL004',
    orderId: 'ORD004',
    customerName: 'Emily Chen',
    address: '321 Elm St, Downtown',
    driver: 'Sarah Wilson',
    status: 'failed',
    estimatedTime: '35 min',
    items: ['Sushi Set', 'Miso Soup'],
    total: 35.00,
    coordinates: { x: 30, y: 60 }
  }
];

// Map Component
const DeliveryMap: React.FC<{ deliveries: Delivery[]; selectedDelivery?: Delivery | null }> = ({ deliveries, selectedDelivery }) => {
  const [hoveredDelivery, setHoveredDelivery] = useState<string | null>(null);

  const getMarkerColor = (status: string) => {
    switch (status) {
      case 'pending': return '#fbbf24';
      case 'in-transit': return '#3b82f6';
      case 'delivered': return '#10b981';
      case 'failed': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getMarkerIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-3 h-3" />;
      case 'in-transit': return <Truck className="w-3 h-3" />;
      case 'delivered': return <CheckCircle className="w-3 h-3" />;
      case 'failed': return <XCircle className="w-3 h-3" />;
      default: return <MapPin className="w-3 h-3" />;
    }
  };

  return (
    <div className="relative bg-gray-50 dark:bg-gray-800 rounded-xl p-4 border-2 border-gray-200 dark:border-gray-700">
      {/* Map Legend */}
      <div className="absolute top-4 right-4 z-10 bg-white dark:bg-gray-700 rounded-lg p-3 shadow-lg">
        <h4 className="text-sm font-semibold mb-2 text-gray-900 dark:text-white">Status Legend</h4>
        <div className="space-y-1">
          {['pending', 'in-transit', 'delivered', 'failed'].map((status) => (
            <div key={status} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: getMarkerColor(status) }}
              />
              <span className="text-xs text-gray-600 dark:text-gray-300 capitalize">{status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Map Container */}
      <div className="relative w-full h-96 bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-700 dark:to-gray-600 rounded-lg overflow-hidden">
        {/* Grid Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Restaurant Location (Center) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
              <span className="text-white text-xs font-bold">R</span>
            </div>
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              Restaurant
            </div>
          </div>
        </div>

        {/* Delivery Markers */}
        {deliveries.map((delivery) => (
          <div
            key={delivery.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 hover:scale-110"
            style={{ 
              left: `${delivery.coordinates.x}%`, 
              top: `${delivery.coordinates.y}%` 
            }}
            onMouseEnter={() => setHoveredDelivery(delivery.id)}
            onMouseLeave={() => setHoveredDelivery(null)}
          >
            {/* Route Line */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <line
                x1="50%"
                y1="50%"
                x2="50%"
                y2="50%"
                stroke={getMarkerColor(delivery.status)}
                strokeWidth="2"
                strokeDasharray="5,5"
                className="animate-pulse"
              />
            </svg>

            {/* Marker */}
            <div className="relative">
              <div 
                className={`w-6 h-6 rounded-full flex items-center justify-center shadow-lg border-2 border-white transition-all duration-200 ${
                  selectedDelivery?.id === delivery.id ? 'ring-4 ring-blue-400' : ''
                }`}
                style={{ backgroundColor: getMarkerColor(delivery.status) }}
              >
                {getMarkerIcon(delivery.status)}
              </div>

              {/* Tooltip */}
              {(hoveredDelivery === delivery.id || selectedDelivery?.id === delivery.id) && (
                <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-800 rounded-lg p-3 shadow-lg border border-gray-200 dark:border-gray-600 min-w-48 z-20">
                  <div className="text-xs space-y-1">
                    <div className="font-semibold text-gray-900 dark:text-white">{delivery.customerName}</div>
                    <div className="text-gray-600 dark:text-gray-300">{delivery.address}</div>
                    <div className="flex items-center space-x-1">
                      <User className="w-3 h-3 text-gray-400" />
                      <span className="text-gray-600 dark:text-gray-300">{delivery.driver}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-gray-400" />
                      <span className="text-gray-600 dark:text-gray-300">
                        {delivery.actualTime ? delivery.actualTime : delivery.estimatedTime}
                      </span>
                    </div>
                    <div className="font-medium text-gray-900 dark:text-white">${delivery.total}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Driver Routes */}
        <div className="absolute bottom-4 left-4 bg-white dark:bg-gray-700 rounded-lg p-3 shadow-lg">
          <h4 className="text-sm font-semibold mb-2 text-gray-900 dark:text-white">Active Routes</h4>
          <div className="space-y-2">
            {deliveries.filter(d => d.status === 'in-transit').map((delivery) => (
              <div key={delivery.id} className="flex items-center space-x-2">
                <Car className="w-4 h-4 text-blue-500" />
                <span className="text-xs text-gray-600 dark:text-gray-300">
                  {delivery.driver} → {delivery.customerName}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Delivery: React.FC = () => {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedDelivery, setSelectedDelivery] = useState<Delivery | null>(null);
  const [showMap, setShowMap] = useState<boolean>(true);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'in-transit': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'delivered': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'failed': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'in-transit': return <Truck className="w-4 h-4" />;
      case 'delivered': return <CheckCircle className="w-4 h-4" />;
      case 'failed': return <XCircle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const filteredDeliveries = selectedStatus === 'all' 
    ? dummyDeliveries 
    : dummyDeliveries.filter(delivery => delivery.status === selectedStatus);

  return (
    <div className="p-8 space-y-8 gradient-bg min-h-screen">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          Delivery Management
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">Track and manage all delivery operations</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Deliveries</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">156</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <Truck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Drivers</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">12</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <User className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">In Transit</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">8</p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-lg">
              <Package className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Success Rate</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">94%</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <CheckCircle className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Map Section */}
      {showMap && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center space-x-2">
              <Navigation className="w-5 h-5" />
              <span>Live Delivery Map</span>
            </h2>
            <button
              onClick={() => setShowMap(false)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <XCircle className="w-5 h-5" />
            </button>
          </div>
          <DeliveryMap 
            deliveries={filteredDeliveries} 
            selectedDelivery={selectedDelivery}
          />
        </Card>
      )}

      {/* Show Map Button */}
      {!showMap && (
        <Card className="p-6">
          <div className="text-center">
            <button
              onClick={() => setShowMap(true)}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Navigation className="w-5 h-5" />
              <span>Show Delivery Map</span>
            </button>
          </div>
        </Card>
      )}

      {/* Filters */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Delivery Tracking</h2>
          <div className="flex space-x-2">
            {['all', 'pending', 'in-transit', 'delivered', 'failed'].map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedStatus === status
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Delivery Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Delivery ID</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Customer</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Address</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Driver</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Time</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Total</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDeliveries.map((delivery) => (
                <tr 
                  key={delivery.id} 
                  className={`border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors ${
                    selectedDelivery?.id === delivery.id ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                  }`}
                  onClick={() => setSelectedDelivery(delivery)}
                >
                  <td className="py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">{delivery.id}</td>
                  <td className="py-3 px-4 text-sm text-gray-700 dark:text-gray-300">{delivery.customerName}</td>
                  <td className="py-3 px-4 text-sm text-gray-700 dark:text-gray-300">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span>{delivery.address}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700 dark:text-gray-300">{delivery.driver}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(delivery.status)}
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(delivery.status)}`}>
                        {delivery.status}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700 dark:text-gray-300">
                    {delivery.actualTime ? delivery.actualTime : delivery.estimatedTime}
                  </td>
                  <td className="py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">${delivery.total}</td>
                  <td className="py-3 px-4">
                    <button className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300">
                      <Navigation className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Delivery;
