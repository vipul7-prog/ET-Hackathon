import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useAppStore } from '../../lib/store';
import { 
  Activity, 
  Map, 
  BarChart2, 
  AlertTriangle, 
  Menu, 
  X,
  Target,
  Zap
} from 'lucide-react';
import { ChatAssistant } from '../../features/ai-assistant/ChatAssistant';

export const AppShell: React.FC = () => {
  const { isSidebarOpen, toggleSidebar } = useAppStore();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <Activity size={20} /> },
    { name: 'World Map', path: '/map', icon: <Map size={20} /> },
    { name: 'Analytics', path: '/analytics', icon: <BarChart2 size={20} /> },
    { name: 'Simulations', path: '/simulations', icon: <Target size={20} /> },
    { name: 'Recommendations', path: '/recommendations', icon: <Zap size={20} /> },
    { name: 'Alerts', path: '/alerts', icon: <AlertTriangle size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-slate-950 text-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } transition-all duration-300 ease-in-out bg-slate-900 border-r border-slate-800 flex flex-col`}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800">
          {isSidebarOpen && (
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              Palantir ESCCC
            </span>
          )}
          <button onClick={toggleSidebar} className="p-2 rounded-md hover:bg-slate-800 text-slate-400">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        
        <nav className="flex-1 py-4 space-y-2 px-3">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              to={item.path}
              className="flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              {item.icon}
              {isSidebarOpen && <span>{item.name}</span>}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-16 flex items-center px-6 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md">
          <h1 className="text-xl font-semibold">Energy Supply Chain Control Center</h1>
          <div className="ml-auto flex items-center gap-4">
            {/* Topbar widgets can go here */}
          </div>
        </header>
        
        <div className="flex-1 overflow-auto p-6 relative">
          <Outlet />
        </div>

        {/* Global AI Chat Assistant */}
        <ChatAssistant />
      </main>
    </div>
  );
};
