import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import Customers from './pages/Customers';
import Menu from './pages/Menu';
import Settings from './pages/Settings';
import Delivery from './pages/Delivery';
import Inventory from './pages/Inventory';
import Messages from './pages/Messages';
import Reports from './pages/Reports';
import Notifications from './pages/Notifications';
import Feedback from './pages/Feedback';
import Backup from './pages/Backup';
import Logs from './pages/Logs';
import Profile from './pages/Profile';
import Security from './pages/Security';

// Placeholder components for remaining routes
const Announcements = () => <div className="p-6"><h1 className="text-2xl font-bold">Announcements</h1><p>Coming soon...</p></div>;
const Analytics = () => <div className="p-6"><h1 className="text-2xl font-bold">Analytics</h1><p>Coming soon...</p></div>;
const Notes = () => <div className="p-6"><h1 className="text-2xl font-bold">Notes</h1><p>Coming soon...</p></div>;
const Overview = () => <div className="p-6"><h1 className="text-2xl font-bold">Overview</h1><p>Coming soon...</p></div>;
const Statistics = () => <div className="p-6"><h1 className="text-2xl font-bold">Statistics</h1><p>Coming soon...</p></div>;
const Kitchen = () => <div className="p-6"><h1 className="text-2xl font-bold">Kitchen</h1><p>Coming soon...</p></div>;
const Calendar = () => <div className="p-6"><h1 className="text-2xl font-bold">Calendar</h1><p>Coming soon...</p></div>;
const Events = () => <div className="p-6"><h1 className="text-2xl font-bold">Events</h1><p>Coming soon...</p></div>;
const Shifts = () => <div className="p-6"><h1 className="text-2xl font-bold">Shifts</h1><p>Coming soon...</p></div>;
const Documents = () => <div className="p-6"><h1 className="text-2xl font-bold">Documents</h1><p>Coming soon...</p></div>;
const Preferences = () => <div className="p-6"><h1 className="text-2xl font-bold">Preferences</h1><p>Coming soon...</p></div>;

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <ThemeProvider>
      <Router>
        <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
          <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />
          
          <div className="flex-1 flex flex-col lg:ml-64">
            <Navbar onMenuToggle={toggleSidebar} />
            
            <main className="flex-1 overflow-y-auto">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/overview" element={<Overview />} />
                <Route path="/statistics" element={<Statistics />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/customers" element={<Customers />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="/delivery" element={<Delivery />} />
                <Route path="/kitchen" element={<Kitchen />} />
                <Route path="/announcements" element={<Announcements />} />
                <Route path="/messages" element={<Messages />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/notifications" element={<Notifications />} />
                <Route path="/feedback" element={<Feedback />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/events" element={<Events />} />
                <Route path="/shifts" element={<Shifts />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/notes" element={<Notes />} />
                <Route path="/documents" element={<Documents />} />
                <Route path="/backup" element={<Backup />} />
                <Route path="/logs" element={<Logs />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/security" element={<Security />} />
                <Route path="/preferences" element={<Preferences />} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </ThemeProvider>
  );
};

export default App;
