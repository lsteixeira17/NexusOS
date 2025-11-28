
import React from 'react';
import { Modal } from '../ui/Modal';

interface ShutdownModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShutdownModal: React.FC<ShutdownModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Ritual de Encerramento" maxWidth="max-w-md">
      <div className="space-y-4">
         <p className="text-slate-400 mb-4">Prepare sua mente para o descanso, Doutor.</p>
         {['Caixa de entrada revisada', 'Agenda de amanhã verificada', 'Anotações processadas'].map((item, idx) => (
            <label key={idx} className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-xl cursor-pointer hover:bg-slate-800 transition-colors">
               <input type="checkbox" className="w-5 h-5 rounded border-slate-600 text-indigo-500 focus:ring-indigo-500 bg-slate-700" />
               <span className="text-slate-200">{item}</span>
            </label>
         ))}
         <button onClick={onClose} className="w-full py-3 mt-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-500 transition-colors">
            Encerrar Dia
         </button>
      </div>
    </Modal>
  );
};
