
import React, { useState, useMemo } from 'react';
import { Transaction, TransactionType, Case, Client } from '../../types';
import { GlassCard } from '../ui/GlassCard';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Plus, 
  Search, 
  Filter, 
  ArrowUpRight, 
  ArrowDownRight, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Edit,
  Trash2
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

interface FinanceTabProps {
  transactions: Transaction[];
  cases: Case[];
  clients: Client[];
  onNewTransaction: () => void;
  onEditTransaction: (t: Transaction) => void;
  onDeleteTransaction: (id: string | number) => void;
}

export const FinanceTab: React.FC<FinanceTabProps> = ({ 
  transactions, 
  cases, 
  clients, 
  onNewTransaction, 
  onEditTransaction, 
  onDeleteTransaction 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<TransactionType | 'all'>('all');

  // Stats Calculation (otimizado com useMemo)
  const stats = useMemo(() => {
  const totalIncome = transactions
    .filter(t => t.type === 'income' && t.status === 'paid')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense' && t.status === 'paid')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const pendingIncome = transactions
    .filter(t => t.type === 'income' && t.status === 'pending')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const pendingExpense = transactions
    .filter(t => t.type === 'expense' && t.status === 'pending')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = totalIncome - totalExpense;

    return { totalIncome, totalExpense, pendingIncome, pendingExpense, balance };
  }, [transactions]);

  const { totalIncome, totalExpense, pendingIncome, pendingExpense, balance } = stats;

  // Filter Logic (otimizado)
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
    const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || t.type === filterType;
    return matchesSearch && matchesType;
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, searchTerm, filterType]);

  // Chart Data Preparation - Real Logic (otimizado)
  const chartData = useMemo(() => {
     const today = new Date();
     const data = [];
     
     // Generate last 6 months
     for (let i = 5; i >= 0; i--) {
        const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
        const monthName = d.toLocaleString('default', { month: 'short' });
        
        // Filter transactions for this month and year
        const monthTransactions = transactions.filter(t => {
           const tDate = new Date(t.date);
           return tDate.getMonth() === d.getMonth() && 
                  tDate.getFullYear() === d.getFullYear() &&
                  t.status === 'paid';
        });

        const income = monthTransactions
           .filter(t => t.type === 'income')
           .reduce((acc, curr) => acc + curr.amount, 0);
           
        const expense = monthTransactions
           .filter(t => t.type === 'expense')
           .reduce((acc, curr) => acc + curr.amount, 0);

        data.push({ name: monthName, income, expense });
     }
     return data;
  }, [transactions]);

  const formatCurrency = (value: number) => 
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  const getStatusBadge = (status: Transaction['status']) => {
    switch(status) {
      case 'paid': return <span className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded"><CheckCircle2 size={12}/> Pago</span>;
      case 'pending': return <span className="flex items-center gap-1 text-xs text-amber-400 bg-amber-500/10 px-2 py-1 rounded"><Clock size={12}/> Pendente</span>;
      case 'overdue': return <span className="flex items-center gap-1 text-xs text-rose-400 bg-rose-500/10 px-2 py-1 rounded"><AlertCircle size={12}/> Atrasado</span>;
    }
  };

  return (
    <div className="space-y-6 animate-slide-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-3xl font-bold text-white">Gestão Financeira</h2>
        <button 
          onClick={onNewTransaction}
          className="px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-500 transition-colors flex items-center gap-2 text-white shadow-lg shadow-indigo-500/20"
        >
          <Plus size={16} /> Nova Transação
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="p-4 flex flex-col justify-between h-32" hoverEffect>
           <div className="flex justify-between items-start">
              <div>
                 <p className="text-slate-400 text-sm">Receita Realizada</p>
                 <h3 className="text-2xl font-bold text-emerald-400 mt-1">{formatCurrency(totalIncome)}</h3>
              </div>
              <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-400"><TrendingUp size={20}/></div>
           </div>
           <div className="text-xs text-slate-500 mt-2 flex items-center gap-1">
              <span className="text-emerald-400 flex items-center"><ArrowUpRight size={12}/> Histórico</span> Total pago
           </div>
        </GlassCard>

        <GlassCard className="p-4 flex flex-col justify-between h-32" hoverEffect>
           <div className="flex justify-between items-start">
              <div>
                 <p className="text-slate-400 text-sm">Despesas Pagas</p>
                 <h3 className="text-2xl font-bold text-rose-400 mt-1">{formatCurrency(totalExpense)}</h3>
              </div>
              <div className="p-2 bg-rose-500/20 rounded-lg text-rose-400"><TrendingDown size={20}/></div>
           </div>
           <div className="text-xs text-slate-500 mt-2 flex items-center gap-1">
              <span className="text-rose-400 flex items-center"><ArrowUpRight size={12}/> Histórico</span> Total pago
           </div>
        </GlassCard>

        <GlassCard className="p-4 flex flex-col justify-between h-32 relative overflow-hidden" hoverEffect>
           <div className="absolute right-0 top-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl -mr-6 -mt-6"></div>
           <div className="flex justify-between items-start relative z-10">
              <div>
                 <p className="text-slate-400 text-sm">Saldo em Caixa</p>
                 <h3 className={`text-2xl font-bold mt-1 ${balance >= 0 ? 'text-white' : 'text-rose-400'}`}>{formatCurrency(balance)}</h3>
              </div>
              <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400"><DollarSign size={20}/></div>
           </div>
        </GlassCard>

        <GlassCard className="p-4 flex flex-col justify-between h-32" hoverEffect>
           <div className="flex justify-between items-start">
              <div>
                 <p className="text-slate-400 text-sm">Previsão (Pendente)</p>
                 <div className="flex flex-col mt-1">
                    <span className="text-sm text-emerald-400 flex items-center gap-1"><ArrowUpRight size={12}/> {formatCurrency(pendingIncome)}</span>
                    <span className="text-sm text-rose-400 flex items-center gap-1"><ArrowDownRight size={12}/> {formatCurrency(pendingExpense)}</span>
                 </div>
              </div>
              <div className="p-2 bg-amber-500/20 rounded-lg text-amber-400"><Clock size={20}/></div>
           </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Chart */}
         <div className="lg:col-span-2">
            <GlassCard className="h-[400px] flex flex-col">
               <h3 className="font-semibold text-lg text-white mb-6">Fluxo de Caixa (Últimos 6 meses)</h3>
               <div className="flex-1 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip 
                           cursor={{fill: 'rgba(99, 102, 241, 0.1)'}}
                           contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#e2e8f0' }}
                        />
                        <Legend />
                        <Bar name="Receitas" dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} />
                        <Bar name="Despesas" dataKey="expense" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                     </BarChart>
                  </ResponsiveContainer>
               </div>
            </GlassCard>
         </div>

         {/* Transaction List */}
         <div className="lg:col-span-1 space-y-4">
            <GlassCard className="h-[400px] flex flex-col">
               <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-white">Transações Recentes</h3>
               </div>

               {/* Filters */}
               <div className="flex gap-2 mb-4">
                  <div className="relative flex-1">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-3 h-3" />
                     <input 
                        type="text" 
                        placeholder="Buscar..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        aria-label="Buscar transações"
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 focus:border-indigo-500 focus:outline-none"
                     />
                  </div>
                  <button 
                     onClick={() => setFilterType(filterType === 'all' ? 'income' : filterType === 'income' ? 'expense' : 'all')}
                     className="px-2 py-1 bg-slate-800 border border-slate-700 rounded-lg text-slate-400 hover:text-white"
                     title="Filtrar Tipo"
                  >
                     <Filter size={14} />
                  </button>
               </div>

               <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2 pr-1">
                  {filteredTransactions.length === 0 ? (
                     <div className="text-center py-10 text-slate-500 text-sm">
                        <div className="flex flex-col items-center">
                           <AlertCircle className="w-10 h-10 mb-2 opacity-30" />
                           <p>Nenhuma transação encontrada</p>
                        </div>
                     </div>
                  ) : (
                     filteredTransactions.map(t => (
                        <div key={t.id} className="p-3 bg-slate-800/40 border border-slate-700/50 rounded-xl hover:bg-slate-800 transition-colors group relative">
                           <div className="flex justify-between items-start">
                              <div>
                                 <p className="text-sm font-medium text-slate-200">{t.description}</p>
                                 <p className="text-xs text-slate-500 mt-0.5">{formatDate(t.date)} • {t.category}</p>
                              </div>
                              <div className="text-right">
                                 <p className={`text-sm font-bold ${t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    {t.type === 'income' ? '+' : '-'} {formatCurrency(t.amount)}
                                 </p>
                                 <div className="mt-1 flex justify-end">{getStatusBadge(t.status)}</div>
                              </div>
                           </div>
                           
                           {/* Hover Actions */}
                           <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                              <button onClick={() => onEditTransaction(t)} className="text-xs text-indigo-400 hover:underline flex items-center gap-1"><Edit size={10}/> Editar</button>
                              <button onClick={() => onDeleteTransaction(t.id)} className="text-xs text-rose-400 hover:underline flex items-center gap-1"><Trash2 size={10}/> Excluir</button>
                           </div>
                        </div>
                     ))
                  )}
               </div>
            </GlassCard>
         </div>
      </div>
    </div>
  );
};
