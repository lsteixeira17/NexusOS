
import React from 'react';
import { Modal } from '../ui/Modal';
import { Transaction, Case } from '../../types';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (e: React.FormEvent<HTMLFormElement>) => void;
  editingTransaction: Transaction | null;
  cases: Case[];
}

export const TransactionModal: React.FC<TransactionModalProps> = ({ isOpen, onClose, onSave, editingTransaction, cases }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={editingTransaction ? "Editar Transação" : "Nova Transação"}>
       <form onSubmit={onSave} className="space-y-4">
          <div>
             <label className="text-xs text-slate-400 uppercase font-medium">Descrição</label>
             <input name="description" required defaultValue={editingTransaction?.description} autoFocus className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-emerald-500 focus:outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="text-xs text-slate-400 uppercase font-medium">Valor (R$)</label>
                <input 
                  name="amount" 
                  type="number" 
                  step="0.01" 
                  min="0"
                  required 
                  defaultValue={editingTransaction?.amount} 
                  className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-emerald-500 focus:outline-none" 
                />
             </div>
             <div>
                <label className="text-xs text-slate-400 uppercase font-medium">Data</label>
                <input name="date" type="date" required defaultValue={editingTransaction?.date || new Date().toISOString().split('T')[0]} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-emerald-500 focus:outline-none" />
             </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="text-xs text-slate-400 uppercase font-medium">Tipo</label>
                <select name="type" defaultValue={editingTransaction?.type || 'income'} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-emerald-500 focus:outline-none">
                   <option value="income">Receita</option>
                   <option value="expense">Despesa</option>
                </select>
             </div>
             <div>
                <label className="text-xs text-slate-400 uppercase font-medium">Categoria</label>
                <select name="category" defaultValue={editingTransaction?.category || 'honorarios'} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-emerald-500 focus:outline-none">
                   <option value="honorarios">Honorários</option>
                   <option value="custas">Custas Proc.</option>
                   <option value="despesas_adm">Desp. Administrativas</option>
                   <option value="pro_labore">Pró-Labore</option>
                   <option value="impostos">Impostos</option>
                   <option value="outros">Outros</option>
                </select>
             </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="text-xs text-slate-400 uppercase font-medium">Vincular Processo</label>
                <select name="linkedCaseId" defaultValue={editingTransaction?.linkedCaseId || ''} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-emerald-500 focus:outline-none">
                   <option value="">Nenhum</option>
                   {cases.map(c => <option key={c.id} value={c.id}>{c.processNumber}</option>)}
                </select>
             </div>
             <div>
                <label className="text-xs text-slate-400 uppercase font-medium">Status</label>
                <select name="status" defaultValue={editingTransaction?.status || 'pending'} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-emerald-500 focus:outline-none">
                   <option value="paid">Pago/Recebido</option>
                   <option value="pending">Pendente</option>
                   <option value="overdue">Atrasado</option>
                </select>
             </div>
          </div>
          <div className="flex justify-end gap-3 mt-6">
             <button type="button" onClick={onClose} className="px-4 py-2 text-slate-400 hover:text-white">Cancelar</button>
             <button type="submit" className="px-6 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-500 font-medium">Salvar</button>
          </div>
       </form>
    </Modal>
  );
};
