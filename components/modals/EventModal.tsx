
import React from 'react';
import { Modal } from '../ui/Modal';
import { CalendarEvent, Case } from '../../types';

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (e: React.FormEvent<HTMLFormElement>) => void;
  editingEvent: CalendarEvent | null;
  cases: Case[];
}

export const EventModal: React.FC<EventModalProps> = ({ isOpen, onClose, onSave, editingEvent, cases }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={editingEvent ? "Editar Evento" : "Novo Evento"} maxWidth="max-w-lg">
       <form onSubmit={onSave} className="space-y-4">
          <div>
             <label className="text-xs text-slate-400 uppercase font-medium">Título</label>
             <input name="title" defaultValue={editingEvent?.title} required className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" placeholder="Ex: Audiência de Instrução" />
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="text-xs text-slate-400 uppercase font-medium">Tipo</label>
                <select name="type" defaultValue={editingEvent?.type || 'prazo'} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none">
                   <option value="audiencia">Audiência</option>
                   <option value="prazo">Prazo</option>
                   <option value="reuniao">Reunião</option>
                   <option value="consulta">Consulta</option>
                   <option value="outro">Outro</option>
                </select>
             </div>
             <div>
                <label className="text-xs text-slate-400 uppercase font-medium">Prioridade</label>
                <select name="priority" defaultValue={editingEvent?.priority || 'medium'} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none">
                   <option value="low">Baixa</option>
                   <option value="medium">Média</option>
                   <option value="high">Alta</option>
                </select>
             </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="text-xs text-slate-400 uppercase font-medium">Data</label>
                <input name="date" type="date" required defaultValue={editingEvent?.date || new Date().toISOString().split('T')[0]} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" />
             </div>
             <div>
                <label className="text-xs text-slate-400 uppercase font-medium">Hora</label>
                <input name="time" type="time" defaultValue={editingEvent?.time} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" />
             </div>
          </div>
          <div>
             <label className="text-xs text-slate-400 uppercase font-medium">Local / Link</label>
             <input name="location" defaultValue={editingEvent?.location} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" placeholder="Sala de reuniões ou Link do Zoom" />
          </div>
          <div>
             <label className="text-xs text-slate-400 uppercase font-medium">Vincular a Processo</label>
             <select name="linkedCaseId" defaultValue={editingEvent?.linkedCaseId || ''} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none">
                <option value="">Sem vínculo</option>
                {cases.map(c => (
                   <option key={c.id} value={c.id}>{c.processNumber} - {c.title}</option>
                ))}
             </select>
          </div>
          <div>
             <label className="text-xs text-slate-400 uppercase font-medium">Descrição</label>
             <textarea name="description" defaultValue={editingEvent?.description} rows={3} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" />
          </div>
          <div className="flex justify-end gap-3 mt-6">
             <button type="button" onClick={onClose} className="px-4 py-2 text-slate-400 hover:text-white">Cancelar</button>
             <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 font-medium">Salvar Evento</button>
          </div>
       </form>
    </Modal>
  );
};
