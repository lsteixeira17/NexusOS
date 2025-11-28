
import { Case, Task, Notification, CalendarEvent, Transaction, Document } from '../types';

export const INITIAL_CASES: Case[] = [
  {
    id: 1,
    processNumber: '5001234-12.2023.8.21.0001',
    title: 'Silva vs Construtora X',
    clientName: 'João Silva',
    opposingParty: 'Construtora X Ltda',
    localidade: 'Porto Alegre',
    court: '1ª Vara Cível',
    classType: 'Indenizatória',
    lastEvent: 'Conclusão para Sentença',
    lastEventDate: new Date().toISOString(),
    distributionDate: '2023-01-15',
    value: 150000,
    priority: 'high',
    status: 'julgamento',
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    processNumber: '5044211-99.2024.8.21.0001',
    title: 'Inventário Família Souza',
    clientName: 'Maria Souza',
    opposingParty: '-',
    localidade: 'Canoas',
    court: 'Vara de Família',
    classType: 'Inventário',
    lastEvent: 'Aguardando Avaliação',
    lastEventDate: new Date(Date.now() - 86400000 * 2).toISOString(),
    distributionDate: '2024-02-10',
    value: 500000,
    priority: 'medium',
    status: 'in_progress',
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    processNumber: '5100022-33.2022.8.21.0001',
    title: 'Execução Tech Soluções',
    clientName: 'Tech Soluções',
    opposingParty: 'Varejo Y',
    localidade: 'São Paulo',
    court: '3ª Vara Empresarial',
    classType: 'Execução de Título',
    lastEvent: 'Citação Positiva',
    lastEventDate: new Date(Date.now() - 86400000 * 10).toISOString(),
    distributionDate: '2022-11-05',
    value: 75000,
    priority: 'low',
    status: 'in_progress',
    createdAt: new Date().toISOString(),
  }
];

export const INITIAL_TASKS: Task[] = [
  { id: 101, title: 'Protocolar Petição Inicial - Caso Silva', dueDate: new Date().toISOString().split('T')[0], caseId: 1, isCompleted: false },
  { id: 102, title: 'Ligar para o cliente Maria Souza', dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], caseId: 2, isCompleted: false },
  { id: 103, title: 'Revisar honorários Tech Soluções', dueDate: '', caseId: 3, isCompleted: true }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 1,
    title: 'Prazo: Silva vs Construtora',
    message: 'Prazo para réplica vence em 24h.',
    type: 'prazo',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    read: false,
    relatedId: 1
  },
  {
    id: 2,
    title: 'Nova Tarefa',
    message: 'Revisar contrato de honorários.',
    type: 'tarefa',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    read: false,
    relatedId: 101
  },
   {
    id: 3,
    title: 'Sistema Atualizado',
    message: 'Bem-vindo ao Nexus OS v2.0',
    type: 'info',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    read: true
  }
];

export const INITIAL_EVENTS: CalendarEvent[] = [
  {
    id: 201,
    title: 'Audiência de Instrução',
    type: 'audiencia',
    date: new Date().toISOString().split('T')[0], // Hoje
    time: '14:30',
    duration: 60,
    description: 'Audiência presencial na 1ª Vara Cível. Chegar 15min antes.',
    location: 'Fórum Central - Sala 202',
    priority: 'high',
    status: 'confirmed',
    linkedCaseId: 1
  },
  {
    id: 202,
    title: 'Prazo: Réplica',
    type: 'prazo',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Amanhã
    time: '23:59',
    description: 'Protocolar réplica no sistema Eproc.',
    priority: 'high',
    status: 'pending',
    linkedCaseId: 1
  },
  {
    id: 203,
    title: 'Reunião com Cliente',
    type: 'reuniao',
    date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0], // Daqui a 3 dias
    time: '10:00',
    duration: 45,
    description: 'Alinhamento sobre inventário.',
    priority: 'medium',
    status: 'pending',
    linkedCaseId: 2
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 301,
    description: 'Honorários Iniciais - Silva',
    amount: 5000,
    type: 'income',
    category: 'honorarios',
    date: new Date().toISOString().split('T')[0],
    status: 'paid',
    linkedCaseId: 1,
  },
  {
    id: 302,
    description: 'Custas Processuais - Inventário',
    amount: 1200,
    type: 'expense',
    category: 'custas',
    date: new Date(Date.now() - 86400000 * 5).toISOString().split('T')[0],
    status: 'paid',
    linkedCaseId: 2
  },
  {
    id: 303,
    description: 'Honorários Mensais - Tech',
    amount: 2500,
    type: 'income',
    category: 'honorarios',
    date: new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0],
    status: 'pending',
    linkedCaseId: 3
  },
  {
    id: 304,
    description: 'Aluguel Escritório',
    amount: 3000,
    type: 'expense',
    category: 'despesas_adm',
    date: new Date().toISOString().split('T')[0],
    status: 'pending'
  }
];

export const INITIAL_DOCUMENTS: Document[] = [
  {
    id: 401,
    name: 'Procuração - João Silva.pdf',
    type: 'application/pdf',
    size: 1024 * 500, // 500kb
    category: 'procuracao',
    uploadDate: new Date(Date.now() - 86400000 * 10).toISOString(),
    linkedCaseId: 1,
    tags: ['assinado', 'digital']
  },
  {
    id: 402,
    name: 'Contrato Social - Tech Soluções.pdf',
    type: 'application/pdf',
    size: 1024 * 1024 * 2.5, // 2.5mb
    category: 'contrato',
    uploadDate: new Date(Date.now() - 86400000 * 30).toISOString(),
    linkedCaseId: 3,
    tags: ['importante']
  },
  {
    id: 403,
    name: 'Foto Local Acidente.jpg',
    type: 'image/jpeg',
    size: 1024 * 1024 * 4, // 4mb
    category: 'prova',
    uploadDate: new Date(Date.now() - 86400000 * 2).toISOString(),
    linkedCaseId: 1,
    description: 'Foto tirada pelo cliente no local da obra.'
  }
];
