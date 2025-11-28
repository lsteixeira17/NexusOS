
export type Priority = 'low' | 'medium' | 'high';
export type Status = 'pending' | 'in_progress' | 'julgamento' | 'completed' | 'archived';

export interface Case {
  id: string | number;
  processNumber: string; // numero
  classType: string; // classe
  clientName: string; // autores
  opposingParty: string; // reus
  localidade: string;
  title: string; // assunto
  lastEvent: string; // ultimoEvento
  lastEventDate: string; // dataHoraEvento
  distributionDate: string; // dataDistribuicao
  value: number; // valorCausa
  court?: string; // Optional in import, but good to have
  priority: Priority;
  status: Status;
  description?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Task {
  id: string | number;
  title: string;
  dueDate: string;
  caseId?: string | number;
  isCompleted: boolean;
}

export interface Client {
  id: string | number;
  name: string;
  cpf: string;
  phone: string;
  email: string;
  address?: string;
  createdAt: string;
}

export interface Notification {
  id: string | number;
  title: string;
  message: string;
  type: 'prazo' | 'prazo_vencido' | 'tarefa' | 'lembrete' | 'info';
  timestamp: string;
  read: boolean;
  relatedId?: string | number;
}

// Novos tipos para Agenda
export type EventType = 'audiencia' | 'prazo' | 'reuniao' | 'consulta' | 'outro';
export type EventStatus = 'pending' | 'confirmed' | 'canceled' | 'completed';

export interface CalendarEvent {
  id: string | number;
  title: string;
  type: EventType;
  date: string; // YYYY-MM-DD
  time?: string; // HH:mm
  duration?: number; // minutos
  description?: string;
  location?: string;
  priority: Priority;
  status: EventStatus;
  linkedCaseId?: string | number; // Vinculo com processo
  linkedClientId?: string | number; // Vinculo com cliente
}

// Novos tipos para Financeiro
export type TransactionType = 'income' | 'expense';
export type TransactionStatus = 'paid' | 'pending' | 'overdue';
export type TransactionCategory = 'honorarios' | 'custas' | 'despesas_adm' | 'pro_labore' | 'impostos' | 'outros';

export interface Transaction {
  id: string | number;
  description: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  date: string; // YYYY-MM-DD
  status: TransactionStatus;
  linkedCaseId?: string | number;
  linkedClientId?: string | number;
}

// Novos tipos para Documentos
export type DocumentCategory = 'peticao' | 'contrato' | 'procuracao' | 'sentenca' | 'prova' | 'outros';

export interface Document {
  id: string | number;
  name: string;
  type: string; // mime type (pdf, jpg, etc)
  size: number; // bytes
  category: DocumentCategory;
  uploadDate: string;
  url?: string; // Base64 simulado para demo
  linkedCaseId?: string | number;
  linkedClientId?: string | number;
  tags?: string[];
  description?: string;
}

export type Tab = 'overview' | 'cases' | 'balance' | 'contexts' | 'clients' | 'agenda' | 'documents';

export interface ChartData {
  name: string;
  value: number;
  value2?: number;
}
