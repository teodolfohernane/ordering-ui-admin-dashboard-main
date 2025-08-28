import React from 'react';
import { ShoppingCart, Users, DollarSign, Utensils } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import StatCard from '../components/StatCard';
import Card from '../components/Card';
import { dashboardStats, customerChartData, revenueChartData, orders } from '../data/dummyData';
import { useTheme } from '../context/ThemeContext';

const Dashboard: React.FC = () => {
  const { colorTheme } = useTheme();
  
  const getChartColor = () => {
    switch (colorTheme) {
      case 'light-brown':
        return '#d97706';
      case 'light-green':
        return '#059669';
      case 'light-blue':
        return '#2563eb';
      default:
        return '#22c55e';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'preparing': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'ready': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'delivered': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="p-8 space-y-8 gradient-bg min-h-screen">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          Dashboard
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">Welcome to your food ordering admin dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Orders"
          value={dashboardStats.totalOrders}
          icon={ShoppingCart}
          change="+12% from last month"
          changeType="positive"
        />
        <StatCard
          title="Total Customers"
          value={dashboardStats.totalCustomers}
          icon={Users}
          change="+8% from last month"
          changeType="positive"
        />
        <StatCard
          title="Total Revenue"
          value={`$${dashboardStats.totalRevenue.toLocaleString()}`}
          icon={DollarSign}
          change="+15% from last month"
          changeType="positive"
        />
        <StatCard
          title="Menu Items"
          value={dashboardStats.totalMenuItems}
          icon={Utensils}
          change="+3 new items"
          changeType="positive"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Revenue Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke={getChartColor()} strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Customer Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={customerChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill={getChartColor()} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Orders</h3>
          <button className="btn-primary text-sm">View All</button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Order ID</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Customer</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Items</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Total</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">{order.id}</td>
                  <td className="py-3 px-4 text-sm text-gray-700 dark:text-gray-300">{order.customerName}</td>
                  <td className="py-3 px-4 text-sm text-gray-700 dark:text-gray-300">
                    {order.items.slice(0, 2).join(', ')}
                    {order.items.length > 2 && ` +${order.items.length - 2} more`}
                  </td>
                  <td className="py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">${order.total}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700 dark:text-gray-300">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
