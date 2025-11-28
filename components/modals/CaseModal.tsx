
import React from 'react';
import { Modal } from '../ui/Modal';
import { Case, Priority, Status } from '../../types';
import { Utils } from '../../App'; // We might need to duplicate Utils or pass helpers, but for now assuming Utils is accessible or we inline the currency helper

interface CaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (caseData: FormData) => void;
  editingCase: Case | null;
}

export const CaseModal: React.FC<CaseModalProps> = ({ isOpen, onClose, onSave, editingCase }) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    onSave(formData);
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={editingCase ? "Editar Processo" : "Novo Processo"}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-slate-400 uppercase font-medium">Número</label>
            <input 
              name="processNumber" 
              defaultValue={editingCase?.processNumber} 
              required 
              pattern="[0-9]{7}-[0-9]{2}\.[0-9]{4}\.[0-9]\.[0-9]{2}\.[0-9]{4}"
              className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" 
              placeholder="0000000-00.0000.0.00.0000"
              title="Formato: 0000000-00.0000.0.00.0000"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400 uppercase font-medium">Classe</label>
            <input name="classType" defaultValue={editingCase?.classType} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" placeholder="Ex: Procedimento Comum" />
          </div>
        </div>
        <div>
          <label className="text-xs text-slate-400 uppercase font-medium">Assunto/Título</label>
          <input name="title" defaultValue={editingCase?.title} required className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-slate-400 uppercase font-medium">Autor(es)</label>
            <input name="clientName" defaultValue={editingCase?.clientName} required className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" />
          </div>
          <div>
            <label className="text-xs text-slate-400 uppercase font-medium">Réu(s)</label>
            <input name="opposingParty" defaultValue={editingCase?.opposingParty} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
           <div>
              <label className="text-xs text-slate-400 uppercase font-medium">Localidade</label>
              <input name="localidade" defaultValue={editingCase?.localidade} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" />
           </div>
           <div>
              <label className="text-xs text-slate-400 uppercase font-medium">Vara/Comarca</label>
              <input name="court" defaultValue={editingCase?.court} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" />
           </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="text-xs text-slate-400 uppercase font-medium">Valor</label>
            <input name="value" type="number" step="0.01" defaultValue={editingCase?.value} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" />
          </div>
          <div>
            <label className="text-xs text-slate-400 uppercase font-medium">Prioridade</label>
            <select name="priority" defaultValue={editingCase?.priority || 'medium'} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none">
               <option value="low">Baixa</option>
               <option value="medium">Média</option>
               <option value="high">Alta</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-slate-400 uppercase font-medium">Status</label>
            <select name="status" defaultValue={editingCase?.status || 'pending'} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none">
               <option value="pending">Triagem</option>
               <option value="in_progress">Em Andamento</option>
               <option value="julgamento">Julgamento</option>
               <option value="completed">Concluído</option>
               <option value="archived">Arquivado</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
           <div>
              <label className="text-xs text-slate-400 uppercase font-medium">Data Distribuição</label>
              <input name="distributionDate" type="date" defaultValue={editingCase?.distributionDate ? editingCase.distributionDate.split('T')[0] : ''} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" />
           </div>
           <div>
              <label className="text-xs text-slate-400 uppercase font-medium">Data Evento</label>
              <input name="lastEventDate" type="datetime-local" defaultValue={editingCase?.lastEventDate ? editingCase.lastEventDate.substring(0, 16) : ''} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" />
           </div>
        </div>
        <div>
          <label className="text-xs text-slate-400 uppercase font-medium">Último Evento</label>
          <textarea name="lastEvent" defaultValue={editingCase?.lastEvent} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none h-20" />
        </div>
        <div className="flex justify-end gap-3 mt-6">
           <button type="button" onClick={onClose} className="px-4 py-2 text-slate-400 hover:text-white">Cancelar</button>
           <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 font-medium">Salvar</button>
        </div>
      </form>
    </Modal>
  );
};
