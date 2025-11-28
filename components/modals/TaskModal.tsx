
import React from 'react';
import { Modal } from '../ui/Modal';
import { Task } from '../../types';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (e: React.FormEvent<HTMLFormElement>) => void;
  editingTask?: Task | null;
}

export const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, onSave, editingTask }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={editingTask ? "Editar Tarefa" : "Nova Tarefa"} maxWidth="max-w-md">
      <form onSubmit={onSave} className="space-y-4">
        <div>
          <label className="text-xs text-slate-400 uppercase font-medium">Descrição</label>
          <input name="title" defaultValue={editingTask?.title} required autoFocus className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-emerald-500 focus:outline-none" />
        </div>
        <div>
          <label className="text-xs text-slate-400 uppercase font-medium">Prazo</label>
          <input name="dueDate" type="date" defaultValue={editingTask?.dueDate ? editingTask.dueDate.split('T')[0] : ''} required className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-emerald-500 focus:outline-none" />
        </div>
        <div className="flex justify-end gap-3 mt-6">
           <button type="button" onClick={onClose} className="px-4 py-2 text-slate-400 hover:text-white">Cancelar</button>
           <button type="submit" className="px-6 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-500 font-medium">{editingTask ? 'Salvar Alterações' : 'Adicionar Tarefa'}</button>
        </div>
      </form>
    </Modal>
  );
};
