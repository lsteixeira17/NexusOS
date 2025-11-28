
import React from 'react';
import { Modal } from '../ui/Modal';
import { Client } from '../../types';

interface ClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (e: React.FormEvent<HTMLFormElement>) => void;
  editingClient?: Client | null;
}

export const ClientModal: React.FC<ClientModalProps> = ({ isOpen, onClose, onSave, editingClient }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={editingClient ? "Editar Cliente" : "Novo Cliente"} maxWidth="max-w-lg">
      <form onSubmit={onSave} className="space-y-4">
        <div>
           <label className="text-xs text-slate-400 uppercase font-medium">Nome Completo</label>
           <input name="name" defaultValue={editingClient?.name} required className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" />
        </div>
        <div className="grid grid-cols-2 gap-4">
           <div>
              <label className="text-xs text-slate-400 uppercase font-medium">CPF/CNPJ</label>
              <input 
                name="cpf" 
                defaultValue={editingClient?.cpf} 
                required 
                minLength={11}
                maxLength={18}
                className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" 
                placeholder="000.000.000-00 ou 00.000.000/0000-00"
              />
           </div>
           <div>
              <label className="text-xs text-slate-400 uppercase font-medium">Telefone</label>
              <input 
                name="phone" 
                defaultValue={editingClient?.phone} 
                required 
                type="tel"
                className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" 
                placeholder="(00) 00000-0000"
              />
           </div>
        </div>
        <div>
           <label className="text-xs text-slate-400 uppercase font-medium">Email</label>
           <input name="email" type="email" defaultValue={editingClient?.email} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" placeholder="cliente@email.com" />
        </div>
        <div>
           <label className="text-xs text-slate-400 uppercase font-medium">Endereço</label>
           <textarea name="address" rows={2} defaultValue={editingClient?.address} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none" placeholder="Endereço completo" />
        </div>
        <div className="flex justify-end gap-3 mt-6">
           <button type="button" onClick={onClose} className="px-4 py-2 text-slate-400 hover:text-white">Cancelar</button>
           <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 font-medium">{editingClient ? 'Salvar Alterações' : 'Cadastrar Cliente'}</button>
        </div>
      </form>
    </Modal>
  );
};
