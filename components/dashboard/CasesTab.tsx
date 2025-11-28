import React, { useState, useMemo } from 'react';
import { Case, Status } from '../../types';
import { Search, Plus, FileText, Trash2, Copy, Download, Upload, AlertCircle, Eye } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';

interface CasesTabProps {
  cases: Case[];
  onDelete: (id: string | number) => void;
  onDuplicate: (id: string | number) => void;
  onEdit: (caseItem: Case) => void;
  onView: (caseItem: Case) => void;
  onNewCase: () => void;
  onImport: () => void;
}

export const CasesTab: React.FC<CasesTabProps> = ({ cases, onDelete, onDuplicate, onEdit, onView, onNewCase, onImport }) => {
  const [filterStatus, setFilterStatus] = useState<Status | 'all'>('all');
  const [localSearch, setLocalSearch] = useState('');

  const filteredCases = useMemo(() => {
    return cases.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(localSearch.toLowerCase()) || 
                          c.clientName.toLowerCase().includes(localSearch.toLowerCase()) ||
                          c.processNumber.includes(localSearch);
    const matchesStatus = filterStatus === 'all' || c.status === filterStatus;
    return matchesSearch && matchesStatus;
  });
  }, [cases, localSearch, filterStatus]);

  const getStatusColor = (status: Status) => {
    switch(status) {
      case 'in_progress': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'julgamento': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'completed': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'archived': return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
      default: return 'bg-slate-500/20 text-slate-400';
    }
  };

  const exportCSV = () => {
    if (cases.length === 0) return;
    
    // Headers matching the logic extraction requirements exactly
    const headers = [
        'Número Processo', 'Classe', 'Autores', 'Réus', 'Localidade', 'Assunto', 
        'Último Evento', 'Data/Hora Evento', 'Data Distribuição', 'Valor da Causa'
    ];
    
    // Row mapping matching logic requirements
    // CSV logic extracted: 0:numero, 1:classe, 2:autores, 3:reus, 4:localidade, 5:assunto, 6:ultimoEvento, 7:dataHoraEvento, 8:dataDistribuicao, 9:valorCausa
    const rows = cases.map(c => [
        `"${c.processNumber || ''}"`,
        `"${c.classType || ''}"`,
        `"${c.clientName || ''}"`,
        `"${c.opposingParty || ''}"`,
        `"${c.localidade || ''}"`,
        `"${c.title || ''}"`,
        `"${c.lastEvent || ''}"`,
        `"${c.lastEventDate || ''}"`,
        `"${c.distributionDate || ''}"`,
        c.value || 0
    ]);
    
    const csvContent = "\ufeff" + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `processos_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-3xl font-bold text-white">Lista de Processos</h2>
        <div className="flex gap-3">
           <button onClick={exportCSV} className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors flex items-center gap-2 text-slate-300">
             <Download size={16} /> Exportar
           </button>
           <button onClick={onImport} className="px-4 py-2 bg-emerald-600/20 border border-emerald-500/50 text-emerald-400 rounded-lg text-sm font-medium hover:bg-emerald-600/30 transition-colors flex items-center gap-2">
             <Upload size={16} /> Importar
           </button>
           <button onClick={onNewCase} className="px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-500 transition-colors flex items-center gap-2 text-white shadow-lg shadow-indigo-500/20">
             <Plus size={16} /> Novo Processo
           </button>
        </div>
      </div>

      {/* Filters */}
      <GlassCard className="p-4">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
               <input 
                  type="text" 
                  placeholder="Filtrar por nome, cliente ou número..." 
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  aria-label="Buscar processos"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-200 focus:border-indigo-500 focus:outline-none"
               />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0">
               {(['all', 'in_progress', 'julgamento', 'completed', 'archived'] as const).map(status => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                       filterStatus === status ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                     {status === 'all' ? 'Todos' : status.replace('_', ' ').toUpperCase()}
                  </button>
               ))}
            </div>
         </div>
      </GlassCard>

      {/* Table */}
      <GlassCard className="p-0 overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full">
               <thead className="bg-slate-900/50 border-b border-slate-800">
                  <tr>
                     <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Processo</th>
                     <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Assunto</th>
                     <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Cliente</th>
                     <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
                     <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Valor</th>
                     <th className="px-6 py-4 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">Ações</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-800">
                  {filteredCases.length === 0 ? (
                     <tr>
                        <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                           <div className="flex flex-col items-center">
                              <AlertCircle className="w-12 h-12 mb-3 opacity-30" />
                              <p className="text-lg font-medium mb-1">Nenhum processo encontrado</p>
                              <p className="text-sm">Tente ajustar os filtros ou criar um novo processo</p>
                           </div>
                        </td>
                     </tr>
                  ) : (
                     filteredCases.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-800/30 transition-all group">
                           <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                 <span className={`w-2 h-2 rounded-full ${c.priority === 'high' ? 'bg-rose-500' : c.priority === 'medium' ? 'bg-amber-500' : 'bg-blue-500'}`}></span>
                                 <span className="text-sm font-mono text-indigo-400">{c.processNumber}</span>
                              </div>
                           </td>
                           <td className="px-6 py-4">
                              <div className="text-sm text-slate-200 font-medium">{c.title}</div>
                              <div className="text-xs text-slate-500">{c.classType}</div>
                           </td>
                           <td className="px-6 py-4 text-sm text-slate-300">{c.clientName}</td>
                           <td className="px-6 py-4">
                              <span className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(c.status)}`}>
                                 {c.status.replace('_', ' ').toUpperCase()}
                              </span>
                           </td>
                           <td className="px-6 py-4 text-sm font-medium text-emerald-400">
                              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(c.value)}
                           </td>
                           <td className="px-6 py-4 text-right">
                              <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                 <button onClick={() => onView(c)} className="p-1.5 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded transition-colors" title="Ver Detalhes">
                                    <Eye size={16} />
                                 </button>
                                 <button onClick={() => onEdit(c)} className="p-1.5 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded transition-colors" title="Editar">
                                    <FileText size={16} />
                                 </button>
                                 <button onClick={() => onDuplicate(c.id)} className="p-1.5 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded transition-colors" title="Duplicar">
                                    <Copy size={16} />
                                 </button>
                                 <button onClick={() => onDelete(c.id)} className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded transition-colors" title="Excluir">
                                    <Trash2 size={16} />
                                 </button>
                              </div>
                           </td>
                        </tr>
                     ))
                  )}
               </tbody>
            </table>
         </div>
      </GlassCard>
    </div>
  );
};