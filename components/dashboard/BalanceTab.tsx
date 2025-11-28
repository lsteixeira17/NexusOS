import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const PRODUCTIVITY_DATA = [
  { day: 'Seg', tasks: 12 },
  { day: 'Ter', tasks: 19 },
  { day: 'Qua', tasks: 15 },
  { day: 'Qui', tasks: 25 },
  { day: 'Sex', tasks: 22 },
  { day: 'Sáb', tasks: 8 },
  { day: 'Dom', tasks: 5 },
];

export const BalanceTab: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-slide-in">
       <GlassCard>
          <h3 className="font-semibold text-lg text-white mb-6">Produtividade Semanal</h3>
          <div className="h-80 w-full">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={PRODUCTIVITY_DATA}>
                   <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                   <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                   <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                   <Tooltip 
                      cursor={{fill: 'rgba(99, 102, 241, 0.1)'}}
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#e2e8f0' }}
                   />
                   <Bar dataKey="tasks" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
             </ResponsiveContainer>
          </div>
       </GlassCard>

       <GlassCard className="flex flex-col justify-center items-center text-center p-12">
          <div className="text-slate-400 mb-4">Módulo Financeiro</div>
          <h3 className="text-2xl font-bold text-white mb-2">Em Desenvolvimento</h3>
          <p className="text-slate-500 max-w-sm">
             A integração com APIs bancárias e balanço patrimonial estará disponível na versão 2.1 do Nexus OS.
          </p>
       </GlassCard>
    </div>
  );
};
