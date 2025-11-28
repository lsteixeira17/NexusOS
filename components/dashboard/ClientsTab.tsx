import React, { useState, useMemo } from 'react';
import { Client } from '../../types';
import { GlassCard } from '../ui/GlassCard';
import { Search, Plus, Mail, Phone, MapPin, User, AlertCircle, Calendar, Hash, Edit, Trash2 } from 'lucide-react';

interface ClientsTabProps {
  clients: Client[];
  onNewClient: () => void;
  onEditClient: (client: Client) => void;
  onDeleteClient: (id: string | number) => void;
}

export const ClientsTab: React.FC<ClientsTabProps> = ({ clients, onNewClient, onEditClient, onDeleteClient }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClients = useMemo(() => {
    return clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.cpf.includes(searchTerm) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );
  }, [clients, searchTerm]);

  return (
    <div className="space-y-6 animate-slide-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-3xl font-bold text-white">Carteira de Clientes</h2>
        <button 
          onClick={onNewClient}
          className="px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-500 transition-colors flex items-center gap-2 text-white shadow-lg shadow-indigo-500/20"
        >
          <Plus size={16} /> Novo Cliente
        </button>
      </div>

      <GlassCard className="p-4">
         <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
               type="text" 
               placeholder="Buscar por nome, CPF ou email..." 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               aria-label="Buscar clientes"
               className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-200 focus:border-indigo-500 focus:outline-none"
            />
         </div>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClients.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-12 text-slate-500">
             <AlertCircle className="w-12 h-12 mb-3 opacity-50" />
             <p className="text-lg font-medium">Nenhum cliente encontrado</p>
             <p className="text-sm">Cadastre novos clientes para gerenciar seus dados.</p>
          </div>
        ) : (
          filteredClients.map(client => (
            <GlassCard key={client.id} hoverEffect className="flex flex-col h-full group relative animate-slide-in">
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 z-10">
                <button onClick={() => onEditClient(client)} className="p-2 text-slate-400 hover:text-indigo-400 bg-slate-900/80 rounded-lg hover:bg-indigo-500/10 transition-colors" title="Editar">
                  <Edit size={14} />
                </button>
                <button onClick={() => onDeleteClient(client.id)} className="p-2 text-slate-400 hover:text-rose-400 bg-slate-900/80 rounded-lg hover:bg-rose-500/10 transition-colors" title="Excluir">
                  <Trash2 size={14} />
                </button>
              </div>
              <div className="flex items-center gap-4 mb-4 pb-4 border-b border-slate-700/50">
                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-indigo-400">
                  <User size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-100">{client.name}</h3>
                  <div className="flex items-center text-xs text-slate-400 mt-1">
                     <Calendar size={10} className="mr-1"/> 
                     Desde {new Date(client.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
              
              <div className="space-y-3 flex-1 text-sm">
                <div className="flex items-start gap-3 text-slate-300">
                   <div className="w-6 text-slate-500 flex justify-center"><Hash size={14} /></div>
                   <span className="font-mono">{client.cpf}</span>
                </div>
                <div className="flex items-start gap-3 text-slate-300">
                   <div className="w-6 text-slate-500 flex justify-center"><Phone size={14} /></div>
                   <span>{client.phone}</span>
                </div>
                <div className="flex items-start gap-3 text-slate-300">
                   <div className="w-6 text-slate-500 flex justify-center"><Mail size={14} /></div>
                   <span className="truncate">{client.email}</span>
                </div>
                <div className="flex items-start gap-3 text-slate-300">
                   <div className="w-6 text-slate-500 flex justify-center"><MapPin size={14} /></div>
                   <span className="line-clamp-2">{client.address || 'Endereço não informado'}</span>
                </div>
              </div>
            </GlassCard>
          ))
        )}
      </div>
    </div>
  );
};