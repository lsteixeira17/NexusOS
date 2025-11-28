import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Case } from '../../types';
import { Edit, Copy, Trash2, Clock, FileText, DollarSign, Calendar } from 'lucide-react';

interface CaseDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  caseItem: Case | null;
  onEdit: (c: Case) => void;
  onDuplicate: (id: string | number) => void;
  onDelete: (id: string | number) => void;
}

export const CaseDetailsModal: React.FC<CaseDetailsModalProps> = ({ 
  isOpen, onClose, caseItem, onEdit, onDuplicate, onDelete 
}) => {
  const [activeTab, setActiveTab] = useState<'details' | 'deadlines' | 'docs' | 'finance' | 'history'>('details');

  if (!caseItem) return null;

  const formatCurrency = (value: number) => 
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('pt-BR');
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'in_progress': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'julgamento': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'completed': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'archived': return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
      default: return 'bg-slate-500/20 text-slate-400';
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'details':
        return (
          <div className="space-y-4 text-sm animate-in fade-in duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div><strong className="text-slate-400 block mb-1">Processo:</strong> <span className="text-slate-200 font-mono">{caseItem.processNumber}</span></div>
              <div><strong className="text-slate-400 block mb-1">Classe:</strong> <span className="text-slate-200">{caseItem.classType}</span></div>
              <div><strong className="text-slate-400 block mb-1">Autor(es):</strong> <span className="text-slate-200">{caseItem.clientName}</span></div>
              <div><strong className="text-slate-400 block mb-1">Réu(s):</strong> <span className="text-slate-200">{caseItem.opposingParty}</span></div>
              <div><strong className="text-slate-400 block mb-1">Assunto:</strong> <span className="text-slate-200">{caseItem.title}</span></div>
              <div><strong className="text-slate-400 block mb-1">Localidade:</strong> <span className="text-slate-200">{caseItem.localidade}</span></div>
              <div><strong className="text-slate-400 block mb-1">Valor da Causa:</strong> <span className="text-emerald-400 font-medium">{formatCurrency(caseItem.value)}</span></div>
              <div><strong className="text-slate-400 block mb-1">Distribuição:</strong> <span className="text-slate-200">{formatDate(caseItem.distributionDate)}</span></div>
              <div>
                 <strong className="text-slate-400 block mb-1">Status:</strong>
                 <span className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(caseItem.status)}`}>
                    {caseItem.status.replace('_', ' ').toUpperCase()}
                 </span>
              </div>
              <div><strong className="text-slate-400 block mb-1">Data/Hora Evento:</strong> <span className="text-slate-200">{caseItem.lastEventDate ? new Date(caseItem.lastEventDate).toLocaleString('pt-BR') : 'N/A'}</span></div>
            </div>
            <div className="pt-4 border-t border-slate-800">
              <strong className="text-slate-400 block mb-2">Último Evento:</strong>
              <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                 <p className="text-slate-200">{caseItem.lastEvent}</p>
              </div>
            </div>
            {caseItem.description && (
               <div className="pt-4">
                  <strong className="text-slate-400 block mb-2">Observações:</strong>
                  <p className="text-slate-300 bg-slate-800/30 p-3 rounded-lg">{caseItem.description}</p>
               </div>
            )}
          </div>
        );
      case 'deadlines':
        return <div className="text-center py-12 text-slate-500">Nenhum prazo cadastrado para este processo.</div>;
      case 'docs':
        return <div className="text-center py-12 text-slate-500">Nenhum documento anexado.</div>;
      case 'finance':
        return <div className="text-center py-12 text-slate-500">Nenhum lançamento financeiro.</div>;
      case 'history':
        return (
           <div className="space-y-4">
              <div className="border-l-2 border-indigo-500 pl-4 py-1 ml-2">
                 <p className="text-sm text-slate-400">Sistema</p>
                 <p className="text-slate-200">Processo criado</p>
                 <p className="text-xs text-slate-500">{formatDate(caseItem.createdAt)}</p>
              </div>
              <div className="border-l-2 border-slate-700 pl-4 py-1 ml-2">
                 <p className="text-sm text-slate-400">Sistema</p>
                 <p className="text-slate-200">Última atualização</p>
                 <p className="text-xs text-slate-500">{formatDate(caseItem.updatedAt || new Date().toISOString())}</p>
              </div>
           </div>
        );
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Detalhes do Processo`} maxWidth="max-w-3xl">
      <div className="flex flex-col h-full">
        {/* Tabs */}
        <div className="flex border-b border-slate-700 mb-6 overflow-x-auto">
          {[
            { id: 'details', label: 'Gestão', icon: FileText },
            { id: 'deadlines', label: 'Prazos', icon: Calendar },
            { id: 'docs', label: 'Docs', icon: FileText },
            { id: 'finance', label: 'Financeiro', icon: DollarSign },
            { id: 'history', label: 'Histórico', icon: Clock },
          ].map((tab) => (
             <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'details' | 'deadlines' | 'docs' | 'finance' | 'history')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                   activeTab === tab.id 
                   ? 'border-indigo-500 text-indigo-400' 
                   : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
             >
                <tab.icon size={16} />
                {tab.label}
             </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 min-h-[300px]">
           {renderTabContent()}
        </div>

        {/* Footer Actions */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-800">
           <div className="flex gap-3">
              <button onClick={() => onEdit(caseItem)} className="px-4 py-2 bg-slate-800 border border-slate-700 text-slate-300 rounded-lg hover:bg-slate-700 hover:text-white transition-colors flex items-center gap-2">
                 <Edit size={16} /> Editar
              </button>
              <button onClick={() => onDuplicate(caseItem.id)} className="px-4 py-2 bg-slate-800 border border-slate-700 text-slate-300 rounded-lg hover:bg-slate-700 hover:text-white transition-colors flex items-center gap-2">
                 <Copy size={16} /> Duplicar
              </button>
           </div>
           <button onClick={() => onDelete(caseItem.id)} className="px-4 py-2 bg-rose-900/20 border border-rose-900/50 text-rose-400 rounded-lg hover:bg-rose-900/40 transition-colors flex items-center gap-2">
              <Trash2 size={16} /> Excluir
           </button>
        </div>
      </div>
    </Modal>
  );
};