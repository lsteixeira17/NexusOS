
import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { Case, Task, Tab } from '../../types';
import { Play, Pause, RefreshCw, Clock, CheckCircle2, AlertCircle, FilePlus, CheckSquare, FileText, Trash2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface OverviewTabProps {
  cases: Case[];
  tasks: Task[];
  onNavigate: (tab: Tab) => void;
  onOpenShutdown: () => void;
  onNewTask: () => void;
  onNewCase: () => void;
  onToggleTask: (id: string | number) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string | number) => void;
  timeLeft: number;
  isTimerRunning: boolean;
  toggleTimer: () => void;
  resetTimer: () => void;
}

const ENERGY_DATA = [
  { time: '08:00', value: 30 },
  { time: '09:00', value: 45 },
  { time: '10:00', value: 60 },
  { time: '11:00', value: 85 },
  { time: '12:00', value: 50 },
  { time: '13:00', value: 65 },
  { time: '14:00', value: 70 },
  { time: '15:00', value: 55 },
  { time: '16:00', value: 40 },
];

export const OverviewTab: React.FC<OverviewTabProps> = ({ 
  cases, 
  tasks, 
  onNavigate, 
  onOpenShutdown, 
  onNewCase, 
  onNewTask,
  onToggleTask,
  onEditTask,
  onDeleteTask,
  timeLeft,
  isTimerRunning,
  toggleTimer,
  resetTimer
}) => {
  // Stats
  const pendingTasks = tasks.filter(t => !t.isCompleted);
  const nextDeadline = pendingTasks.length > 0 
    ? [...pendingTasks].sort((a, b) => {
        const dateA = new Date(a.dueDate).getTime();
        const dateB = new Date(b.dueDate).getTime();
        return dateA - dateB;
      })[0]
    : null;
  const criticalCases = cases.filter(c => c.priority === 'high');

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const timerProgress = ((25 * 60 - timeLeft) / (25 * 60)) * 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-slide-in">
      {/* Left Column */}
      <div className="lg:col-span-2 space-y-8">
        {/* Hero Card */}
        <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r from-indigo-950 to-nexus-900 border border-indigo-500/20 shadow-2xl group">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all duration-700"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-2">Bom dia, Doutor.</h2>
            <p className="text-slate-300 max-w-md mb-6">
              O sistema identificou <span className="font-bold text-white">{pendingTasks.length}</span> tarefas pendentes e <span className="font-bold text-white">{criticalCases.length}</span> processos prioritários.
            </p>
            <div className="flex gap-3">
              <button onClick={() => onNavigate('cases')} className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/25 active:scale-95">
                Ver Processos
              </button>
              <button onClick={onOpenShutdown} className="px-6 py-2.5 bg-white/5 text-white border border-white/10 rounded-xl font-medium hover:bg-white/10 transition-colors backdrop-blur active:scale-95">
                Ritual de Encerramento
              </button>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <GlassCard className="flex items-center space-x-3 border-l-4 border-l-yellow-400" hoverEffect>
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">Foco Hoje</div>
              <div className="text-xl font-bold text-white">2h 15m</div>
            </div>
          </GlassCard>
          <GlassCard className="flex items-center space-x-3 border-l-4 border-l-emerald-400" hoverEffect>
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">Eficiência</div>
              <div className="text-xl font-bold text-white">{tasks.length - pendingTasks.length}/{tasks.length}</div>
            </div>
          </GlassCard>
          <GlassCard className="flex items-center space-x-3 border-l-4 border-l-rose-400" hoverEffect>
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">Próximo Prazo</div>
              <div className="text-sm font-bold text-white truncate">
                {nextDeadline ? new Date(nextDeadline.dueDate).toLocaleDateString('pt-BR') : 'Nenhum'}
              </div>
            </div>
          </GlassCard>
          <GlassCard className="flex items-center space-x-3 border-l-4 border-l-blue-400" hoverEffect>
             <div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">Audiências</div>
              <div className="text-xl font-bold text-white">0</div>
            </div>
          </GlassCard>
        </div>

        {/* Chart */}
        <GlassCard>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-lg text-white">Fluxo de Energia Cognitiva</h3>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ENERGY_DATA}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#e2e8f0' }}
                />
                <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-4">
           <button onClick={onNewCase} className="group p-4 rounded-2xl glass hover:bg-indigo-500/10 border border-slate-800 hover:border-indigo-500/50 transition-all flex flex-col items-center justify-center text-center h-32">
              <div className="w-10 h-10 mb-3 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <FilePlus className="w-6 h-6" />
              </div>
              <div className="text-sm font-medium text-slate-200">Novo Processo</div>
           </button>
           <button onClick={onNewTask} className="group p-4 rounded-2xl glass hover:bg-emerald-500/10 border border-slate-800 hover:border-emerald-500/50 transition-all flex flex-col items-center justify-center text-center h-32">
              <div className="w-10 h-10 mb-3 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <CheckSquare className="w-6 h-6" />
              </div>
              <div className="text-sm font-medium text-slate-200">Nova Tarefa</div>
           </button>
        </div>
      </div>

      {/* Right Column */}
      <div className="space-y-8">
        {/* Timer */}
        <GlassCard className="text-center relative overflow-hidden border-t border-t-indigo-500/50">
           <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none"></div>
           <div className="flex justify-between items-center mb-6">
              <h3 className="font-semibold text-lg text-white">Modo Deep Work</h3>
              <span className={`w-2 h-2 rounded-full ${isTimerRunning ? 'bg-emerald-500 animate-pulse' : 'bg-slate-600'}`}></span>
           </div>

           <div className="relative w-48 h-48 mx-auto mb-8 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="96" cy="96" r="88" stroke="#1e293b" strokeWidth="8" fill="transparent"/>
                <circle 
                  cx="96" cy="96" r="88" 
                  stroke="#6366f1" strokeWidth="8" fill="transparent" 
                  strokeDasharray={553} 
                  strokeDashoffset={553 - (553 * timerProgress) / 100} 
                  strokeLinecap="round" 
                  className="transition-all duration-1000 ease-linear"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold tracking-tighter text-white font-mono">{formatTime(timeLeft)}</span>
                  <span className="text-xs text-indigo-400 uppercase tracking-[0.2em] mt-2">Pomodoro</span>
              </div>
           </div>

           <div className="flex gap-3 justify-center">
              <button onClick={toggleTimer} className={`flex-1 py-3 px-6 rounded-xl font-semibold text-white shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 ${isTimerRunning ? 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/25' : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/25'}`}>
                 {isTimerRunning ? <Pause size={18} /> : <Play size={18} />}
                 {isTimerRunning ? 'Pausar' : 'Iniciar'}
              </button>
              <button onClick={resetTimer} className="p-3 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
                 <RefreshCw size={18} />
              </button>
           </div>
        </GlassCard>

        {/* Tasks List */}
        <GlassCard className="min-h-[300px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-lg text-white">Próximas Ações</h3>
            <span className="text-xs text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded">{pendingTasks.length}</span>
          </div>
          <div className="space-y-3 max-h-[400px] overflow-y-auto custom-scrollbar">
            {pendingTasks.length === 0 ? (
              <div className="text-center text-slate-500 py-8">
                <CheckCircle2 className="w-12 h-12 mx-auto mb-2 opacity-20" />
                <p>Tudo em dia!</p>
              </div>
            ) : (
              pendingTasks.map(task => (
                <div key={task.id} className="group flex items-start p-3 rounded-xl bg-slate-800/30 hover:bg-slate-800 transition-all border border-transparent hover:border-slate-700">
                   <button 
                      onClick={() => onToggleTask(task.id)}
                      className="mt-1 w-5 h-5 rounded-md border-2 border-slate-600 hover:border-emerald-500 cursor-pointer flex items-center justify-center mr-3 transition-colors shrink-0"
                      title="Marcar como completa"
                   >
                      {task.isCompleted && <CheckCircle2 size={14} className="text-emerald-500" />}
                   </button>
                   <div className="flex-1">
                      <p className={`font-medium text-sm transition-colors ${task.isCompleted ? 'text-slate-500 line-through' : 'text-slate-200 group-hover:text-white'}`}>{task.title}</p>
                      <div className="flex items-center mt-1 gap-2">
                         {!task.isCompleted && new Date(task.dueDate) < new Date() && <span className="text-[10px] px-2 py-0.5 rounded-full text-rose-400 bg-rose-500/10 font-medium flex items-center gap-1"><AlertCircle size={10} /> Atrasado</span>}
                         <span className="text-xs text-slate-500 flex items-center gap-1"><Clock size={10} /> {task.dueDate}</span>
                      </div>
                   </div>
                   <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 ml-2">
                      <button onClick={() => onEditTask(task)} className="p-1 text-slate-400 hover:text-indigo-400" title="Editar">
                         <FileText size={12} />
                      </button>
                      <button onClick={() => onDeleteTask(task.id)} className="p-1 text-slate-400 hover:text-rose-400" title="Excluir">
                         <Trash2 size={12} />
                      </button>
                   </div>
                </div>
              ))
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
