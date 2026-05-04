import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Mail, Settings as SettingsIcon, Users, Rocket, History as HistoryIcon } from 'lucide-react';

import Settings from './pages/Settings';
import Audience from './pages/Audience';
import Compose from './pages/Compose';
import History from './pages/History';

const NavLink = ({ to, icon: Icon, children }: { to: string, icon: any, children: React.ReactNode }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link 
      to={to} 
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
        isActive 
          ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20' 
          : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
      }`}
    >
      <Icon size={20} className={isActive ? 'text-blue-400' : ''} />
      {children}
    </Link>
  );
};

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-[#0f1115] text-gray-100 font-sans selection:bg-blue-500/30">
        
        {/* Sidebar */}
        <aside className="w-64 bg-[#14171d] border-r border-gray-800 flex flex-col z-10 shadow-2xl">
          <div className="p-6 border-b border-gray-800">
            <h2 className="text-2xl font-black tracking-tight flex items-center gap-3 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
              <Mail className="text-blue-500" />
              AI Suite
            </h2>
            <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest font-semibold">Browser Client</p>
          </div>
          
          <nav className="flex-1 p-4 space-y-2">
            <NavLink to="/settings" icon={SettingsIcon}>Settings</NavLink>
            <NavLink to="/audience" icon={Users}>Audience</NavLink>
            <NavLink to="/" icon={Rocket}>Runner</NavLink>
            <NavLink to="/history" icon={HistoryIcon}>History</NavLink>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto bg-gradient-to-br from-[#0f1115] to-[#14171d]">
          <Routes>
            <Route path="/" element={<Compose />} />
            <Route path="/audience" element={<Audience />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
