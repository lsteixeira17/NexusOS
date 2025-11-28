
import React, { useState, useMemo } from 'react';
import { Document, Case, Client, DocumentCategory } from '../../types';
import { GlassCard } from '../ui/GlassCard';
import { Modal } from '../ui/Modal';
import { 
  FileText, Upload, Download, Trash2, Search, Filter, 
  File, FileImage, FileVideo, FileArchive, Plus, Tag
} from 'lucide-react';

interface DocumentsTabProps {
  documents: Document[];
  cases: Case[];
  clients: Client[];
  onAddDocument: (doc: Omit<Document, 'id'>) => void;
  onDeleteDocument: (id: string | number) => void;
}

export const DocumentsTab: React.FC<DocumentsTabProps> = ({ 
  documents, cases, clients, onAddDocument, onDeleteDocument 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<DocumentCategory | 'all'>('all');
  const [isUploadModalOpen, setUploadModalOpen] = useState(false);

  // Form State
  const [uploadForm, setUploadForm] = useState({
    category: 'outros',
    description: '',
    linkedCaseId: '',
    linkedClientId: '',
    tags: ''
  });

  const categories: { id: DocumentCategory; label: string }[] = [
    { id: 'peticao', label: 'Petição' },
    { id: 'contrato', label: 'Contrato' },
    { id: 'procuracao', label: 'Procuração' },
    { id: 'sentenca', label: 'Sentença' },
    { id: 'prova', label: 'Prova/Mídia' },
    { id: 'outros', label: 'Outros' }
  ];

  const getFileIcon = (mimeType: string) => {
    if (mimeType.includes('pdf')) return <FileText className="h-8 w-8 text-rose-500" />;
    if (mimeType.includes('image')) return <FileImage className="h-8 w-8 text-blue-500" />;
    if (mimeType.includes('video')) return <FileVideo className="h-8 w-8 text-purple-500" />;
    if (mimeType.includes('zip') || mimeType.includes('rar')) return <FileArchive className="h-8 w-8 text-orange-500" />;
    return <File className="h-8 w-8 text-slate-400" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Simulate file upload by converting to base64 (not storing full content in mock for performance, just metadata logic)
      const newDoc = {
        name: file.name,
        type: file.type,
        size: file.size,
        category: uploadForm.category,
        description: uploadForm.description,
        linkedCaseId: uploadForm.linkedCaseId,
        linkedClientId: uploadForm.linkedClientId,
        tags: uploadForm.tags.split(',').map(t => t.trim()).filter(Boolean),
        uploadDate: new Date().toISOString(),
        url: '#' // Mock URL
      };
      onAddDocument(newDoc);
      setUploadModalOpen(false);
      setUploadForm({ category: 'outros', description: '', linkedCaseId: '', linkedClientId: '', tags: '' });
    }
  };

  const filteredDocs = useMemo(() => {
    return documents.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          d.tags?.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === 'all' || d.category === filterCategory;
    return matchesSearch && matchesCategory;
  });
  }, [documents, searchTerm, filterCategory]);

  return (
    <div className="space-y-6 animate-slide-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-3xl font-bold text-white">Gestão de Documentos</h2>
        <button onClick={() => setUploadModalOpen(true)} className="px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-500 transition-colors flex items-center gap-2 text-white shadow-lg shadow-indigo-500/20">
          <Upload size={16} /> Upload Arquivo
        </button>
      </div>

      {/* Filters */}
      <GlassCard className="p-4">
         <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
               <input 
                  type="text" 
                  placeholder="Buscar por nome ou tag..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  aria-label="Buscar documentos"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-200 focus:border-indigo-500 focus:outline-none"
               />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0">
               <button
                  onClick={() => setFilterCategory('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors border ${
                     filterCategory === 'all' ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-transparent border-slate-700 text-slate-400 hover:border-slate-500'
                  }`}
               >
                  Todos
               </button>
               {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setFilterCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors border ${
                       filterCategory === cat.id ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-transparent border-slate-700 text-slate-400 hover:border-slate-500'
                    }`}
                  >
                     {cat.label}
                  </button>
               ))}
            </div>
         </div>
      </GlassCard>

      {/* Grid */}
      {filteredDocs.length === 0 ? (
         <div className="flex flex-col items-center justify-center py-20 text-slate-500">
            <FileText className="w-16 h-16 mb-4 opacity-20" />
            <p className="text-lg font-medium mb-1">Nenhum documento encontrado</p>
            <p className="text-sm">Faça upload de documentos para começar</p>
         </div>
      ) : (
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredDocs.map(doc => (
               <GlassCard key={doc.id} hoverEffect className="group relative flex flex-col h-full animate-slide-in">
                  <div className="flex items-start justify-between mb-4">
                     <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-800">
                        {getFileIcon(doc.type)}
                     </div>
                     <button onClick={() => onDeleteDocument(doc.id)} className="p-2 text-slate-500 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                     </button>
                  </div>
                  
                  <h3 className="font-semibold text-slate-200 text-sm mb-1 truncate" title={doc.name}>{doc.name}</h3>
                  <div className="text-xs text-slate-500 mb-3">{formatFileSize(doc.size)} • {new Date(doc.uploadDate).toLocaleDateString()}</div>
                  
                  {doc.tags && doc.tags.length > 0 && (
                     <div className="flex flex-wrap gap-1 mb-4">
                        {doc.tags.map((tag, i) => (
                           <span key={i} className="px-1.5 py-0.5 bg-slate-800 text-slate-400 text-[10px] rounded flex items-center gap-1">
                              <Tag size={8} /> {tag}
                           </span>
                        ))}
                     </div>
                  )}

                  <div className="mt-auto pt-4 border-t border-slate-800 flex justify-between items-center">
                     <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold px-2 py-1 bg-slate-900 rounded">
                        {doc.category}
                     </span>
                     <button className="text-indigo-400 hover:text-indigo-300 text-xs flex items-center gap-1">
                        <Download size={12} /> Baixar
                     </button>
                  </div>
               </GlassCard>
            ))}
         </div>
      )}

      {/* Upload Modal */}
      <Modal isOpen={isUploadModalOpen} onClose={() => setUploadModalOpen(false)} title="Upload de Documento" maxWidth="max-w-lg">
         <div className="space-y-4">
            <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center hover:border-indigo-500 transition-colors bg-slate-900/50">
               <input 
                  type="file" 
                  id="file-upload" 
                  className="hidden" 
                  onChange={handleFileUpload}
               />
               <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
                  <Upload className="w-10 h-10 text-indigo-500 mb-2" />
                  <span className="text-slate-300 font-medium">Clique para selecionar</span>
                  <span className="text-xs text-slate-500 mt-1">PDF, Imagens, Word, Excel</span>
               </label>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="text-xs text-slate-400 uppercase font-medium">Categoria</label>
                  <select 
                     value={uploadForm.category}
                     onChange={(e) => setUploadForm({...uploadForm, category: e.target.value})}
                     className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none"
                  >
                     {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
               </div>
               <div>
                  <label className="text-xs text-slate-400 uppercase font-medium">Tags</label>
                  <input 
                     value={uploadForm.tags}
                     onChange={(e) => setUploadForm({...uploadForm, tags: e.target.value})}
                     placeholder="Separe por vírgula"
                     className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none"
                  />
               </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="text-xs text-slate-400 uppercase font-medium">Vincular Processo</label>
                  <select 
                     value={uploadForm.linkedCaseId}
                     onChange={(e) => setUploadForm({...uploadForm, linkedCaseId: e.target.value})}
                     className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none"
                  >
                     <option value="">Nenhum</option>
                     {cases.map(c => <option key={c.id} value={c.id}>{c.processNumber}</option>)}
                  </select>
               </div>
               <div>
                  <label className="text-xs text-slate-400 uppercase font-medium">Vincular Cliente</label>
                  <select 
                     value={uploadForm.linkedClientId}
                     onChange={(e) => setUploadForm({...uploadForm, linkedClientId: e.target.value})}
                     className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none"
                  >
                     <option value="">Nenhum</option>
                     {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
               </div>
            </div>

            <div>
               <label className="text-xs text-slate-400 uppercase font-medium">Descrição</label>
               <textarea 
                  value={uploadForm.description}
                  onChange={(e) => setUploadForm({...uploadForm, description: e.target.value})}
                  rows={2}
                  className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500 focus:outline-none"
               />
            </div>
         </div>
      </Modal>
    </div>
  );
};
