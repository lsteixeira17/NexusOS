
import React from 'react';
import { LayoutDashboard, Scale, BarChart3, Hexagon, Users, Calendar, FileText } from 'lucide-react';
import { Tab } from '../types';

interface SidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'overview', icon: LayoutDashboard, label: 'Visão Geral' },
    { id: 'agenda', icon: Calendar, label: 'Agenda & Prazos' },
    { id: 'cases', icon: Scale, label: 'Processos' },
    { id: 'documents', icon: FileText, label: 'Documentos' },
    { id: 'clients', icon: Users, label: 'Clientes' },
    { id: 'balance', icon: BarChart3, label: 'Financeiro' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-20 flex flex-col items-center py-8 z-50 glass border-r-0 border-r-slate-800/50">
      <div className="mb-12 p-3 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-[0_0_15px_rgba(99,102,241,0.5)] cursor-pointer hover:scale-110 transition-transform duration-300">
        <Hexagon className="w-6 h-6 text-white fill-white" />
      </div>

      <nav className="flex-1 flex flex-col space-y-6 w-full px-3">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as Tab)}
              className={`p-3 rounded-xl transition-all duration-300 relative group flex justify-center ${
                isActive ? 'bg-indigo-500/20 text-indigo-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              <item.icon className="w-6 h-6" />
              
              {/* Tooltip */}
              <span className="absolute left-16 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 border border-slate-700 shadow-lg">
                {item.label}
              </span>
              
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-500 rounded-r-full" />
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};
