import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Mail, Settings, Users, LayoutDashboard } from 'lucide-react';

// Placeholder Pages
const Dashboard = () => <div className="p-8"><h1 className="text-2xl font-bold mb-4">Dashboard</h1><p>Welcome to AI Suite Mailer.</p></div>;
const SettingsPage = () => <div className="p-8"><h1 className="text-2xl font-bold mb-4">Settings</h1><p>Configure your SMTP and AI API Keys here.</p></div>;
const Audience = () => <div className="p-8"><h1 className="text-2xl font-bold mb-4">Audience</h1><p>Import CSVs and manage contacts.</p></div>;
const Compose = () => <div className="p-8"><h1 className="text-2xl font-bold mb-4">Compose Campaign</h1><p>Write prompts and schedule emails.</p></div>;

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
        
        {/* Sidebar */}
        <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Mail className="text-blue-600" />
              AI Suite
            </h2>
          </div>
          <nav className="flex-1 p-4 space-y-2">
            <Link to="/" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
              <LayoutDashboard size={20} /> Dashboard
            </Link>
            <Link to="/audience" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
              <Users size={20} /> Audience
            </Link>
            <Link to="/compose" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
              <Mail size={20} /> Compose
            </Link>
          </nav>
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <Link to="/settings" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
              <Settings size={20} /> Settings
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/audience" element={<Audience />} />
            <Route path="/compose" element={<Compose />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
