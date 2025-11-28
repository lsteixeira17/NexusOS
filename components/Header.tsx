import React, { useRef } from 'react';
import { Search, Download, Upload } from 'lucide-react';
import { NotificationSystem } from './NotificationSystem';
import { Notification } from '../types';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onBackup: () => void;
  onRestore: (e: React.ChangeEvent<HTMLInputElement>) => void;
  notifications: Notification[];
  onMarkAsRead: (id: string | number) => void;
  onClearAll: () => void;
  onNotificationClick: (notification: Notification) => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  searchQuery, 
  setSearchQuery, 
  onBackup, 
  onRestore,
  notifications,
  onMarkAsRead,
  onClearAll,
  onNotificationClick
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <header className="px-8 py-6 flex justify-between items-center sticky top-0 z-40 glass-heavy border-b border-slate-800/50 pl-28">
      <div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Nexus OS
        </h1>
        <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">
          {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
        </p>
      </div>

      <div className="flex items-center space-x-6">
        {/* Backup/Restore Actions */}
        <div className="hidden md:flex items-center space-x-2 mr-4 border-r border-slate-700 pr-6">
           <input 
             type="file" 
             ref={fileInputRef}
             className="hidden" 
             accept=".json" 
             onChange={onRestore} 
           />
           <button 
              onClick={() => fileInputRef.current?.click()}
              className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-colors"
              title="Restaurar Backup"
           >
              <Upload className="w-5 h-5" />
           </button>
           <button 
              onClick={onBackup}
              className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-slate-800/50 rounded-lg transition-colors"
              title="Fazer Backup"
           >
              <Download className="w-5 h-5" />
           </button>
        </div>

        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="w-4 h-4 text-slate-400 group-focus-within:text-indigo-400 transition-colors" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar (Ctrl+K)..."
            aria-label="Busca global"
            className="bg-slate-900/50 border border-slate-700 text-sm rounded-full pl-10 pr-4 py-2 w-64 focus:w-80 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-300 placeholder-slate-500 text-slate-200"
          />
        </div>

        <NotificationSystem 
          notifications={notifications}
          onMarkAsRead={onMarkAsRead}
          onClearAll={onClearAll}
          onNotificationClick={onNotificationClick}
        />

        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-700 hover:border-indigo-500 transition-colors cursor-pointer shadow-lg">
           <img src="https://picsum.photos/200/200" alt="User Profile" className="w-full h-full object-cover" />
        </div>
      </div>
    </header>
  );
};