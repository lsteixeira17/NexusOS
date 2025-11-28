import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { OverviewTab } from './components/dashboard/OverviewTab';
import { CasesTab } from './components/dashboard/CasesTab';
import { FinanceTab } from './components/dashboard/FinanceTab';
import { ClientsTab } from './components/dashboard/ClientsTab';
import { AgendaTab } from './components/dashboard/AgendaTab';
import { DocumentsTab } from './components/dashboard/DocumentsTab'; // Import new tab
import { CaseDetailsModal } from './components/modals/CaseDetailsModal';
import { CaseModal } from './components/modals/CaseModal';
import { TransactionModal } from './components/modals/TransactionModal';
import { EventModal } from './components/modals/EventModal';
import { TaskModal } from './components/modals/TaskModal';
import { ClientModal } from './components/modals/ClientModal';
import { ShutdownModal } from './components/modals/ShutdownModal';
import { ImportModal } from './components/modals/ImportModal';

import { INITIAL_CASES, INITIAL_TASKS, INITIAL_NOTIFICATIONS, INITIAL_EVENTS, INITIAL_TRANSACTIONS, INITIAL_DOCUMENTS } from './services/mockData';
import { Case, Task, Tab, Priority, Status, Client, Notification, CalendarEvent, EventType, Transaction, TransactionType, TransactionCategory, TransactionStatus, Document } from './types';
import { CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';

// --- CONFIG & UTILS ---

// REMOVIDO 'export' DAQUI PARA CORRIGIR O ERRO DE FAST REFRESH
const APP_CONFIG = {
  version: '2.0',
  storageKeys: {
    processos: 'juristech_processos',
    clientes: 'juristech_clientes',
    tasks: 'juristech_tasks',
    notifications: 'juristech_notifications',
    events: 'juristech_events',
    transactions: 'juristech_transactions', 
    documentos: 'juristech_documentos',
    audit: 'juristech_audit'
  }
};

let idCounter = 0;

// REMOVIDO 'export' DAQUI TAMBÉM
const Utils = {
  generateId: () => {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 9);
    const counter = (idCounter++).toString(36);
    return `${timestamp}-${random}-${counter}`;
  },
  formatCurrency: (value: number | string) => {
    if (!value) return 'R$ 0,00';
    const num = typeof value === 'string' ? parseFloat(value.toString().replace(/[^\d,.-]/g, '').replace(',', '.')) : value;
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(num);
  },
};

const DataManager = {
  save: (key: string, data: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error('Erro ao salvar dados:', e);
      return false;
    }
  },
  load: (key: string) => {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Erro ao carregar dados:', e);
      return null;
    }
  }
};

// --- APP COMPONENT ---

function App() {
  // --- STATE ---
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [cases, setCases] = useState<Case[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);

  // Timer State (Lifted)
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Modals
  const [isCaseModalOpen, setCaseModalOpen] = useState(false);
  const [isTaskModalOpen, setTaskModalOpen] = useState(false);
  const [isClientModalOpen, setClientModalOpen] = useState(false);
  const [isEventModalOpen, setEventModalOpen] = useState(false);
  const [isTransactionModalOpen, setTransactionModalOpen] = useState(false);
  const [isShutdownModalOpen, setShutdownModalOpen] = useState(false);
  const [isImportModalOpen, setImportModalOpen] = useState(false);
  const [isCaseDetailsOpen, setCaseDetailsOpen] = useState(false);
  
  // Selection State
  const [editingCase, setEditingCase] = useState<Case | null>(null);
  const [viewingCase, setViewingCase] = useState<Case | null>(null);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  // Notification
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' as 'success' | 'error' | 'warning' | 'info' });

  // --- EFFECTS ---

  // Load Data on Mount
  useEffect(() => {
    const loadedCases = DataManager.load(APP_CONFIG.storageKeys.processos);
    const loadedTasks = DataManager.load(APP_CONFIG.storageKeys.tasks);
    const loadedClients = DataManager.load(APP_CONFIG.storageKeys.clientes);
    const loadedEvents = DataManager.load(APP_CONFIG.storageKeys.events);
    const loadedTransactions = DataManager.load(APP_CONFIG.storageKeys.transactions);
    const loadedNotifications = DataManager.load(APP_CONFIG.storageKeys.notifications);
    const loadedDocuments = DataManager.load(APP_CONFIG.storageKeys.documentos);
    
    // Validação básica: verificar se é array
    setCases(Array.isArray(loadedCases) ? loadedCases : INITIAL_CASES);
    setTasks(Array.isArray(loadedTasks) ? loadedTasks : INITIAL_TASKS);
    setClients(Array.isArray(loadedClients) ? loadedClients : []);
    setEvents(Array.isArray(loadedEvents) ? loadedEvents : INITIAL_EVENTS);
    setTransactions(Array.isArray(loadedTransactions) ? loadedTransactions : INITIAL_TRANSACTIONS);
    setNotifications(Array.isArray(loadedNotifications) ? loadedNotifications : INITIAL_NOTIFICATIONS);
    setDocuments(Array.isArray(loadedDocuments) ? loadedDocuments : INITIAL_DOCUMENTS);
  }, []);

  // Save Data on Change (skip initial mount to avoid saving empty arrays)
  const isInitialMount = useRef(true);
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    
    // Only save if arrays have items or are explicitly empty (not initial state)
    if (cases.length > 0 || tasks.length > 0 || clients.length > 0 || 
        events.length > 0 || transactions.length > 0 || notifications.length > 0 || documents.length > 0) {
      DataManager.save(APP_CONFIG.storageKeys.processos, cases);
      DataManager.save(APP_CONFIG.storageKeys.tasks, tasks);
      DataManager.save(APP_CONFIG.storageKeys.clientes, clients);
      DataManager.save(APP_CONFIG.storageKeys.events, events);
      DataManager.save(APP_CONFIG.storageKeys.transactions, transactions);
      DataManager.save(APP_CONFIG.storageKeys.notifications, notifications);
      DataManager.save(APP_CONFIG.storageKeys.documentos, documents);
    }
  }, [cases, tasks, clients, events, transactions, notifications, documents]);

  // Timer Effect
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      showNotification('Tempo esgotado! Hora do descanso.', 'info');
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timeLeft]);

  // --- HELPERS ---

  const showNotification = useCallback((message: string, type: 'success' | 'error' | 'warning' | 'info' = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification(prev => ({ ...prev, show: false }));
    }, 4000);
  }, []);

  const toggleTimer = () => setIsTimerRunning(!isTimerRunning);
  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimeLeft(25 * 60);
  };

  // --- HANDLERS: NOTIFICATIONS ---
  
  const handleMarkNotificationAsRead = (id: string | number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };
  
  const handleClearAllNotifications = () => {
    setNotifications([]);
  };

  const handleNotificationClick = (n: Notification) => {
    handleMarkNotificationAsRead(n.id);
    if (n.type === 'prazo' || n.type === 'prazo_vencido') {
        setActiveTab('cases');
    }
  };

  // --- HANDLERS: CASES ---

  const handleDeleteCase = (id: string | number) => {
    if (window.confirm('Tem certeza que deseja excluir este processo?')) {
      setCases(prev => prev.filter(c => c.id !== id));
      if (viewingCase?.id === id) setCaseDetailsOpen(false);
      showNotification('Processo excluído com sucesso!', 'info');
    }
  };

  const handleDuplicateCase = (id: string | number) => {
    const original = cases.find(c => c.id === id);
    if (original) {
      const copy = { 
        ...original, 
        id: Utils.generateId(), 
        title: `${original.title} (Cópia)`,
        processNumber: `${original.processNumber} (CÓPIA)`,
        createdAt: new Date().toISOString()
      };
      setCases([copy, ...cases]);
      showNotification('Processo duplicado com sucesso!');
    }
  };

  const handleSaveCase = (formData: FormData) => {
    const newCase: Case = {
      id: editingCase ? editingCase.id : Utils.generateId(),
      processNumber: formData.get('processNumber') as string,
      classType: formData.get('classType') as string,
      title: formData.get('title') as string,
      clientName: formData.get('clientName') as string,
      opposingParty: formData.get('opposingParty') as string,
      localidade: formData.get('localidade') as string,
      court: formData.get('court') as string,
      value: parseFloat(formData.get('value') as string) || 0,
      priority: formData.get('priority') as Priority,
      status: formData.get('status') as Status,
      lastEvent: formData.get('lastEvent') as string,
      lastEventDate: formData.get('lastEventDate') as string || new Date().toISOString(),
      distributionDate: formData.get('distributionDate') as string || new Date().toISOString(),
      createdAt: editingCase ? editingCase.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      description: formData.get('description') as string, 
    };

    if (editingCase) {
      setCases(prev => prev.map(c => c.id === editingCase.id ? newCase : c));
      if (viewingCase?.id === editingCase.id) setViewingCase(newCase);
      showNotification('Processo atualizado com sucesso!');
    } else {
      setCases(prev => [newCase, ...prev]);
      showNotification('Novo processo criado com sucesso!');
    }
    setCaseModalOpen(false);
    setEditingCase(null);
  };

  // --- HANDLERS: TASKS ---

  const handleSaveTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newTask: Task = {
      id: editingTask ? editingTask.id : Utils.generateId(),
      title: formData.get('title') as string,
      dueDate: formData.get('dueDate') as string,
      isCompleted: editingTask ? editingTask.isCompleted : false
    };
    
    if (editingTask) {
      setTasks(prev => prev.map(t => t.id === editingTask.id ? newTask : t));
      showNotification('Tarefa atualizada com sucesso!');
    } else {
    setTasks(prev => [...prev, newTask]);
      showNotification('Tarefa adicionada com sucesso!');
    }
    setTaskModalOpen(false);
    setEditingTask(null);
  };

  const handleToggleTask = (id: string | number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t));
  };

  const handleDeleteTask = (id: string | number) => {
    if (window.confirm('Excluir esta tarefa?')) {
      setTasks(prev => prev.filter(t => t.id !== id));
      showNotification('Tarefa excluída.', 'info');
    }
  };

  // --- HANDLERS: EVENTS (AGENDA) ---

  const handleSaveEvent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newEvent: CalendarEvent = {
      id: editingEvent ? editingEvent.id : Utils.generateId(),
      title: formData.get('title') as string,
      type: formData.get('type') as EventType,
      date: formData.get('date') as string,
      time: formData.get('time') as string,
      location: formData.get('location') as string,
      description: formData.get('description') as string,
      priority: formData.get('priority') as Priority,
      status: 'pending',
      linkedCaseId: formData.get('linkedCaseId') as string,
    };

    if (editingEvent) {
      setEvents(prev => prev.map(ev => ev.id === editingEvent.id ? newEvent : ev));
      showNotification('Evento atualizado com sucesso!');
    } else {
      setEvents(prev => [newEvent, ...prev]);
      showNotification('Evento agendado com sucesso!');
    }
    setEventModalOpen(false);
    setEditingEvent(null);
  };

  const handleDeleteEvent = (id: string | number) => {
    if (window.confirm('Remover este evento?')) {
      setEvents(prev => prev.filter(e => e.id !== id));
      showNotification('Evento removido.', 'info');
    }
  };

  // --- HANDLERS: TRANSACTIONS (FINANCE) ---

  const handleSaveTransaction = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newTransaction: Transaction = {
      id: editingTransaction ? editingTransaction.id : Utils.generateId(),
      description: formData.get('description') as string,
      amount: parseFloat(formData.get('amount') as string) || 0,
      type: formData.get('type') as TransactionType,
      category: formData.get('category') as TransactionCategory,
      date: formData.get('date') as string,
      status: formData.get('status') as TransactionStatus,
      linkedCaseId: formData.get('linkedCaseId') as string,
      linkedClientId: formData.get('linkedClientId') as string,
    };

    if (editingTransaction) {
      setTransactions(prev => prev.map(t => t.id === editingTransaction.id ? newTransaction : t));
      showNotification('Transação atualizada com sucesso!');
    } else {
      setTransactions(prev => [newTransaction, ...prev]);
      showNotification('Nova transação registrada!');
    }
    setTransactionModalOpen(false);
    setEditingTransaction(null);
  };

  const handleDeleteTransaction = (id: string | number) => {
    if (window.confirm('Excluir esta transação?')) {
      setTransactions(prev => prev.filter(t => t.id !== id));
      showNotification('Transação excluída.', 'info');
    }
  };

  // --- HANDLERS: DOCUMENTS ---

  const handleAddDocument = (newDoc: Omit<Document, 'id'>) => {
    // Add ID to new doc
    const docWithId: Document = { ...newDoc, id: Utils.generateId() };
    setDocuments(prev => [docWithId, ...prev]);
    showNotification('Documento adicionado com sucesso!');
  };

  const handleDeleteDocument = (id: string | number) => {
    if (window.confirm('Excluir este documento?')) {
      setDocuments(prev => prev.filter(d => d.id !== id));
      showNotification('Documento excluído.', 'info');
    }
  };

  // --- HANDLERS: CLIENTS ---

  const handleSaveClient = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newClient: Client = {
      id: editingClient ? editingClient.id : Utils.generateId(),
      name: formData.get('name') as string,
      cpf: formData.get('cpf') as string,
      phone: formData.get('phone') as string,
      email: formData.get('email') as string,
      address: formData.get('address') as string,
      createdAt: editingClient ? editingClient.createdAt : new Date().toISOString()
    };

    if (editingClient) {
      setClients(prev => prev.map(c => c.id === editingClient.id ? newClient : c));
      showNotification('Cliente atualizado com sucesso!');
    } else {
    setClients(prev => [newClient, ...prev]);
      showNotification('Cliente cadastrado com sucesso!');
    }
    setClientModalOpen(false);
    setEditingClient(null);
  };

  const handleDeleteClient = (id: string | number) => {
    if (window.confirm('Tem certeza que deseja excluir este cliente?')) {
      setClients(prev => prev.filter(c => c.id !== id));
      showNotification('Cliente excluído.', 'info');
    }
  };

  // --- HANDLERS: IMPORT/EXPORT/BACKUP ---

  const handleExportBackup = () => {
    const backup = {
      version: APP_CONFIG.version,
      timestamp: new Date().toISOString(),
      data: { 
        processos: cases, 
        clientes: clients,
        tasks: tasks,
        events: events,
        transactions: transactions,
        notifications: notifications,
        documentos: documents
      }
    };
    
    const dataStr = JSON.stringify(backup, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `nexus-backup-${new Date().getTime()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showNotification('Backup realizado com sucesso!');
  };

  const handleRestoreBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const backup = JSON.parse(event.target?.result as string);
        if (!backup.data) throw new Error('Formato inválido');
        
        if (window.confirm('Deseja restaurar este backup? Todos os dados atuais serão substituídos.')) {
          setCases(backup.data.processos || []);
          setClients(backup.data.clientes || []);
          setTasks(backup.data.tasks || []);
          setEvents(backup.data.events || []);
          setTransactions(backup.data.transactions || []);
          setNotifications(backup.data.notifications || []);
          setDocuments(backup.data.documentos || []);
          showNotification('Backup restaurado com sucesso!');
        }
      } catch (err) {
        console.error(err);
        showNotification('Erro ao restaurar backup: Arquivo inválido.', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset input
  };

  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const csvText = event.target?.result as string;
        const lines = csvText.split('\n').filter(line => line.trim());
        let addedCount = 0;
        const newCases: Case[] = [];
        
        // Pular header (linha 0)
        for (let i = 1; i < lines.length; i++) {
          const line = lines[i].trim();
          if (!line) continue;
          
          // Parse CSV considerando aspas (valores podem conter vírgulas)
          const values: string[] = [];
          let current = '';
          let inQuotes = false;
          
          for (let j = 0; j < line.length; j++) {
            const char = line[j];
            if (char === '"') {
              inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
              values.push(current.trim());
              current = '';
            } else {
              current += char;
            }
          }
          values.push(current.trim()); // Último valor
          
          if (values.length >= 10) {
            const processoData: Case = {
              id: Utils.generateId(),
              processNumber: values[0] || '',
              classType: values[1] || '',
              clientName: values[2] || '',
              opposingParty: values[3] || '',
              localidade: values[4] || '',
              title: values[5] || '',
              lastEvent: values[6] || '',
              lastEventDate: values[7] || new Date().toISOString(),
              distributionDate: values[8] || new Date().toISOString(),
              value: parseFloat(values[9]) || 0,
              priority: 'medium',
              status: 'pending',
              court: '',
              createdAt: new Date().toISOString()
            };
            
            newCases.push(processoData);
            addedCount++;
          }
        }
        
        if (newCases.length > 0) {
          setCases(prev => [...newCases, ...prev]);
        setImportModalOpen(false);
          showNotification(`${addedCount} processo(s) importado(s) com sucesso!`);
        } else {
          showNotification('Nenhum processo válido encontrado no arquivo.', 'warning');
        }
      } catch (error) {
        console.error('Erro ao importar CSV:', error);
        showNotification('Erro ao importar arquivo CSV. Verifique o formato.', 'error');
      }
    };
    
    reader.onerror = () => {
      showNotification('Erro ao ler o arquivo.', 'error');
    };
    
    reader.readAsText(file, 'UTF-8');
    e.target.value = '';
  };

  // --- SEARCH FUNCTIONALITY ---
  // Nota: Busca global é implementada, mas não navega automaticamente para evitar interferência
  // O usuário pode usar Ctrl+K para buscar e os resultados aparecem nos filtros de cada aba

  // --- RENDER ---

  return (
    <div className="bg-[#0B0F19] text-slate-100 min-h-screen font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="pl-20 min-h-screen transition-all duration-300">
        <Header 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery} 
          onBackup={handleExportBackup}
          onRestore={handleRestoreBackup}
          notifications={notifications}
          onMarkAsRead={handleMarkNotificationAsRead}
          onClearAll={handleClearAllNotifications}
          onNotificationClick={handleNotificationClick}
        />

        <div className="p-8 max-w-[1600px] mx-auto">
          {activeTab === 'overview' && (
            <OverviewTab 
              cases={cases} 
              tasks={tasks} 
              onNavigate={setActiveTab}
              onOpenShutdown={() => setShutdownModalOpen(true)}
              onNewCase={() => { setEditingCase(null); setCaseModalOpen(true); }}
              onNewTask={() => { setEditingTask(null); setTaskModalOpen(true); }}
              onToggleTask={handleToggleTask}
              onEditTask={(task) => { setEditingTask(task); setTaskModalOpen(true); }}
              onDeleteTask={handleDeleteTask}
              timeLeft={timeLeft}
              isTimerRunning={isTimerRunning}
              toggleTimer={toggleTimer}
              resetTimer={resetTimer}
            />
          )}
          
          {activeTab === 'cases' && (
            <CasesTab 
              cases={cases}
              onDelete={handleDeleteCase}
              onDuplicate={handleDuplicateCase}
              onEdit={(c) => { setEditingCase(c); setCaseModalOpen(true); }}
              onView={(c) => { setViewingCase(c); setCaseDetailsOpen(true); }}
              onNewCase={() => { setEditingCase(null); setCaseModalOpen(true); }}
              onImport={() => setImportModalOpen(true)}
            />
          )}

          {activeTab === 'clients' && (
            <ClientsTab 
              clients={clients}
              onNewClient={() => { setEditingClient(null); setClientModalOpen(true); }}
              onEditClient={(c) => { setEditingClient(c); setClientModalOpen(true); }}
              onDeleteClient={handleDeleteClient}
            />
          )}

          {activeTab === 'agenda' && (
            <AgendaTab 
              events={events}
              cases={cases}
              onNewEvent={() => { setEditingEvent(null); setEventModalOpen(true); }}
              onEditEvent={(ev) => { setEditingEvent(ev); setEventModalOpen(true); }}
              onDeleteEvent={handleDeleteEvent}
            />
          )}

          {activeTab === 'balance' && (
             <FinanceTab 
                transactions={transactions}
                cases={cases}
                clients={clients}
                onNewTransaction={() => { setEditingTransaction(null); setTransactionModalOpen(true); }}
                onEditTransaction={(t) => { setEditingTransaction(t); setTransactionModalOpen(true); }}
                onDeleteTransaction={handleDeleteTransaction}
             />
          )}

          {activeTab === 'documents' && (
             <DocumentsTab 
                documents={documents}
                cases={cases}
                clients={clients}
                onAddDocument={handleAddDocument}
                onDeleteDocument={handleDeleteDocument}
             />
          )}

          {activeTab === 'contexts' && (
             <div className="flex items-center justify-center h-96 text-slate-500 flex-col gap-4">
                <Info className="w-12 h-12 opacity-50" />
                <p>Módulo de Contextos em desenvolvimento.</p>
             </div>
          )}
        </div>
      </main>

      {/* --- NOTIFICATION TOAST --- */}
      {notification.show && (
        <div className={`fixed top-5 right-5 z-[150] p-4 rounded-xl shadow-2xl text-white flex items-center gap-3 animate-slide-in border ${
          notification.type === 'success' ? 'bg-emerald-600/90 border-emerald-500' :
          notification.type === 'error' ? 'bg-rose-600/90 border-rose-500' :
          notification.type === 'warning' ? 'bg-amber-600/90 border-amber-500' : 'bg-blue-600/90 border-blue-500'
        } backdrop-blur-md`}>
           {notification.type === 'success' && <CheckCircle size={20} />}
           {notification.type === 'error' && <AlertCircle size={20} />}
           {notification.type === 'warning' && <AlertTriangle size={20} />}
           {notification.type === 'info' && <Info size={20} />}
           <span className="font-medium">{notification.message}</span>
        </div>
      )}

      {/* --- MODALS --- */}

      <CaseDetailsModal 
        isOpen={isCaseDetailsOpen}
        onClose={() => setCaseDetailsOpen(false)}
        caseItem={viewingCase}
        onEdit={(c) => { setEditingCase(c); setCaseModalOpen(true); }}
        onDuplicate={handleDuplicateCase}
        onDelete={handleDeleteCase}
      />

      <CaseModal 
        isOpen={isCaseModalOpen}
        onClose={() => { setCaseModalOpen(false); setEditingCase(null); }}
        onSave={handleSaveCase}
        editingCase={editingCase}
      />

      <TransactionModal 
        isOpen={isTransactionModalOpen}
        onClose={() => { setTransactionModalOpen(false); setEditingTransaction(null); }}
        onSave={handleSaveTransaction}
        editingTransaction={editingTransaction}
        cases={cases}
      />

      <EventModal 
        isOpen={isEventModalOpen}
        onClose={() => { setEventModalOpen(false); setEditingEvent(null); }}
        onSave={handleSaveEvent}
        editingEvent={editingEvent}
        cases={cases}
      />

      <TaskModal 
        isOpen={isTaskModalOpen}
        onClose={() => { setTaskModalOpen(false); setEditingTask(null); }}
        onSave={handleSaveTask}
        editingTask={editingTask}
      />

      <ClientModal 
        isOpen={isClientModalOpen}
        onClose={() => { setClientModalOpen(false); setEditingClient(null); }}
        onSave={handleSaveClient}
        editingClient={editingClient}
      />

      <ShutdownModal 
        isOpen={isShutdownModalOpen}
        onClose={() => setShutdownModalOpen(false)}
      />

      <ImportModal 
        isOpen={isImportModalOpen}
        onClose={() => setImportModalOpen(false)}
        onImport={handleImportCSV}
      />

    </div>
  );
}

export default App;
