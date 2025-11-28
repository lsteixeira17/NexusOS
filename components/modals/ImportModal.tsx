
import React from 'react';
import { Modal } from '../ui/Modal';
import { Upload } from 'lucide-react';

interface ImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const ImportModal: React.FC<ImportModalProps> = ({ isOpen, onClose, onImport }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Importar Processos" maxWidth="max-w-md">
       <div className="text-center py-8">
          <div className="border-2 border-dashed border-slate-700 rounded-2xl p-8 mb-4 hover:border-emerald-500 transition-colors relative">
             <input 
                type="file" 
                accept=".csv" 
                onChange={onImport}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
             />
             <Upload className="w-12 h-12 mx-auto text-slate-500 mb-2" />
             <p className="text-slate-300 font-medium">Clique para selecionar o arquivo CSV</p>
             <p className="text-xs text-slate-500 mt-2">Formato: Numero,Classe,Autor,Reu,Localidade,Assunto...</p>
          </div>
       </div>
    </Modal>
  );
};
