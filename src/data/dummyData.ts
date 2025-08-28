import { Order, Customer, MenuItem, DashboardStats, ChartData } from '../types';

export const orders: Order[] = [
  {
    id: 'ORD001',
    customerName: 'John Doe',
    items: ['Margherita Pizza', 'Coca Cola'],
    total: 24.99,
    status: 'delivered',
    date: '2024-01-15',
    time: '14:30'
  },
  {
    id: 'ORD002',
    customerName: 'Jane Smith',
    items: ['Chicken Burger', 'French Fries', 'Milkshake'],
    total: 18.50,
    status: 'preparing',
    date: '2024-01-15',
    time: '15:45'
  },
  {
    id: 'ORD003',
    customerName: 'Mike Johnson',
    items: ['Pasta Carbonara', 'Garlic Bread'],
    total: 22.00,
    status: 'pending',
    date: '2024-01-15',
    time: '16:20'
  },
  {
    id: 'ORD004',
    customerName: 'Sarah Wilson',
    items: ['Caesar Salad', 'Iced Tea'],
    total: 12.99,
    status: 'ready',
    date: '2024-01-15',
    time: '17:10'
  },
  {
    id: 'ORD005',
    customerName: 'David Brown',
    items: ['BBQ Ribs', 'Mashed Potatoes', 'Beer'],
    total: 32.50,
    status: 'delivered',
    date: '2024-01-15',
    time: '18:30'
  }
];

export const customers: Customer[] = [
  {
    id: 'CUST001',
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1-555-0123',
    totalOrders: 15,
    totalSpent: 245.50,
    joinDate: '2023-06-15'
  },
  {
    id: 'CUST002',
    name: 'Jane Smith',
    email: 'jane.smith@email.com',
    phone: '+1-555-0124',
    totalOrders: 8,
    totalSpent: 156.75,
    joinDate: '2023-08-22'
  },
  {
    id: 'CUST003',
    name: 'Mike Johnson',
    email: 'mike.johnson@email.com',
    phone: '+1-555-0125',
    totalOrders: 23,
    totalSpent: 389.20,
    joinDate: '2023-05-10'
  },
  {
    id: 'CUST004',
    name: 'Sarah Wilson',
    email: 'sarah.wilson@email.com',
    phone: '+1-555-0126',
    totalOrders: 12,
    totalSpent: 198.90,
    joinDate: '2023-07-03'
  },
  {
    id: 'CUST005',
    name: 'David Brown',
    email: 'david.brown@email.com',
    phone: '+1-555-0127',
    totalOrders: 19,
    totalSpent: 312.45,
    joinDate: '2023-04-18'
  }
];

export const menuItems: MenuItem[] = [
  {
    id: 'MENU001',
    name: 'Margherita Pizza',
    category: 'Pizza',
    price: 14.99,
    description: 'Classic tomato sauce with mozzarella cheese',
    image: '/images/margherita.jpg',
    available: true
  },
  {
    id: 'MENU002',
    name: 'Chicken Burger',
    category: 'Burgers',
    price: 12.50,
    description: 'Grilled chicken breast with fresh vegetables',
    image: '/images/chicken-burger.jpg',
    available: true
  },
  {
    id: 'MENU003',
    name: 'Pasta Carbonara',
    category: 'Pasta',
    price: 16.00,
    description: 'Creamy pasta with bacon and parmesan',
    image: '/images/carbonara.jpg',
    available: true
  },
  {
    id: 'MENU004',
    name: 'Caesar Salad',
    category: 'Salads',
    price: 8.99,
    description: 'Fresh romaine lettuce with caesar dressing',
    image: '/images/caesar-salad.jpg',
    available: true
  },
  {
    id: 'MENU005',
    name: 'BBQ Ribs',
    category: 'Main Course',
    price: 24.50,
    description: 'Slow-cooked ribs with BBQ sauce',
    image: '/images/bbq-ribs.jpg',
    available: false
  }
];

export const dashboardStats: DashboardStats = {
  totalOrders: 156,
  totalCustomers: 89,
  totalRevenue: 2847.50,
  totalMenuItems: 45
};

export const customerChartData: ChartData[] = [
  { name: 'Jan', value: 12 },
  { name: 'Feb', value: 19 },
  { name: 'Mar', value: 15 },
  { name: 'Apr', value: 22 },
  { name: 'May', value: 18 },
  { name: 'Jun', value: 25 }
];

export const revenueChartData: ChartData[] = [
  { name: 'Jan', value: 450 },
  { name: 'Feb', value: 680 },
  { name: 'Mar', value: 520 },
  { name: 'Apr', value: 890 },
  { name: 'May', value: 720 },
  { name: 'Jun', value: 1050 }
];

