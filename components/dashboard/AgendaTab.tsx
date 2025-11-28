
import React, { useState, useMemo } from 'react';
import { CalendarEvent, Case, EventType } from '../../types';
import { GlassCard } from '../ui/GlassCard';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Plus, 
  Search, 
  AlertCircle,
  Filter,
  CheckCircle2,
  Edit,
  Trash2
} from 'lucide-react';

interface AgendaTabProps {
  events: CalendarEvent[];
  cases: Case[];
  onNewEvent: () => void;
  onEditEvent: (event: CalendarEvent) => void;
  onDeleteEvent: (id: string | number) => void;
}

export const AgendaTab: React.FC<AgendaTabProps> = ({ 
  events, 
  cases, 
  onNewEvent, 
  onEditEvent, 
  onDeleteEvent 
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<EventType | 'all'>('all');

  // Helpers de Data
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month, 1).getDay();
  };

  const formatDateStr = (year: number, month: number, day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));

  // Filtragem e ordenação otimizadas
  const sortedEvents = useMemo(() => {
    const filtered = events.filter(e => {
    const matchesSearch = e.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || e.type === filterType;
    const matchesDate = !selectedDate || e.date === selectedDate;
    return matchesSearch && matchesType && matchesDate;
  });

    return [...filtered].sort((a, b) => {
    return new Date(`${a.date}T${a.time || '00:00'}`).getTime() - new Date(`${b.date}T${b.time || '00:00'}`).getTime();
  });
  }, [events, searchTerm, filterType, selectedDate]);

  // Estatísticas (otimizado)
  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);
  const stats = useMemo(() => ({
    total: events.length,
    today: events.filter(e => e.date === todayStr).length,
    prazos: events.filter(e => e.type === 'prazo' && e.status === 'pending').length
  }), [events, todayStr]);

  const getEventTypeColor = (type: EventType) => {
    switch (type) {
      case 'audiencia': return 'bg-rose-500/20 text-rose-300 border-rose-500/30';
      case 'prazo': return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      case 'reuniao': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      default: return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
    }
  };

  const renderCalendarGrid = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];
    const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

    // Empty slots
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="p-2 min-h-[80px] bg-slate-900/30 border border-slate-800/50"></div>);
    }

    // Days
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = formatDateStr(currentDate.getFullYear(), currentDate.getMonth(), day);
      const isToday = dateStr === todayStr;
      const isSelected = dateStr === selectedDate;
      const dayEvents = events.filter(e => e.date === dateStr);

      days.push(
        <div
          key={day}
          onClick={() => setSelectedDate(isSelected ? null : dateStr)}
          className={`p-2 min-h-[80px] border transition-all cursor-pointer relative group ${
            isSelected ? 'bg-indigo-900/30 border-indigo-500' : 
            isToday ? 'bg-slate-800/80 border-slate-600' : 'bg-slate-900/50 border-slate-800 hover:bg-slate-800'
          }`}
        >
          <div className="flex justify-between items-start">
             <span className={`text-sm font-medium ${isToday ? 'text-indigo-400' : 'text-slate-400'}`}>{day}</span>
             {dayEvents.length > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-700 text-[10px] text-white">
                   {dayEvents.length}
                </span>
             )}
          </div>
          
          <div className="mt-1 space-y-1">
             {dayEvents.slice(0, 2).map(ev => (
                <div key={ev.id} className={`text-[10px] truncate px-1 py-0.5 rounded ${getEventTypeColor(ev.type)}`}>
                   {ev.time} {ev.title}
                </div>
             ))}
             {dayEvents.length > 2 && (
                <div className="text-[10px] text-slate-500 pl-1">+{dayEvents.length - 2} mais</div>
             )}
          </div>
        </div>
      );
    }

    return (
      <div className="flex-1">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
             <button onClick={prevMonth} className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-white"><ChevronLeft size={20}/></button>
             <h3 className="text-lg font-bold text-white w-40 text-center">
               {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
             </h3>
             <button onClick={nextMonth} className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-white"><ChevronRight size={20}/></button>
          </div>
          <button onClick={() => setSelectedDate(todayStr)} className="text-xs text-indigo-400 hover:underline">Ir para Hoje</button>
        </div>

        <div className="grid grid-cols-7 gap-px bg-slate-800 border border-slate-700 rounded-xl overflow-hidden shadow-xl">
           {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(d => (
              <div key={d} className="bg-slate-900 p-2 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">{d}</div>
           ))}
           {days}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-slide-in">
       {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-3xl font-bold text-white">Agenda e Prazos</h2>
        <button onClick={onNewEvent} className="px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-500 transition-colors flex items-center gap-2 text-white shadow-lg shadow-indigo-500/20">
          <Plus size={16} /> Novo Evento
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         <GlassCard className="flex items-center justify-between p-4" hoverEffect>
            <div>
               <p className="text-slate-400 text-sm">Total de Eventos</p>
               <p className="text-2xl font-bold text-white">{stats.total}</p>
            </div>
            <CalendarIcon className="text-indigo-500 w-8 h-8" />
         </GlassCard>
         <GlassCard className="flex items-center justify-between p-4" hoverEffect>
            <div>
               <p className="text-slate-400 text-sm">Eventos Hoje</p>
               <p className="text-2xl font-bold text-white">{stats.today}</p>
            </div>
            <Clock className="text-emerald-500 w-8 h-8" />
         </GlassCard>
         <GlassCard className="flex items-center justify-between p-4" hoverEffect>
            <div>
               <p className="text-slate-400 text-sm">Prazos Pendentes</p>
               <p className="text-2xl font-bold text-amber-500">{stats.prazos}</p>
            </div>
            <AlertCircle className="text-amber-500 w-8 h-8" />
         </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Calendar Column */}
         <div className="lg:col-span-2">
            <GlassCard>
               {renderCalendarGrid()}
            </GlassCard>
         </div>

         {/* List Column */}
         <div className="space-y-4">
            <GlassCard className="min-h-[600px] flex flex-col">
               <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-white">
                     {selectedDate ? `Eventos: ${new Date(selectedDate).toLocaleDateString('pt-BR')}` : 'Próximos Eventos'}
                  </h3>
                  {selectedDate && (
                     <button onClick={() => setSelectedDate(null)} className="text-xs text-slate-400 hover:text-white">Ver Todos</button>
                  )}
               </div>

               {/* Filters */}
               <div className="space-y-3 mb-4">
                  <div className="relative">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-3 h-3" />
                     <input 
                        type="text" 
                        placeholder="Buscar..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        aria-label="Buscar eventos"
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 focus:border-indigo-500 focus:outline-none"
                     />
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-1">
                     {(['all', 'audiencia', 'prazo', 'reuniao', 'outro'] as const).map(type => (
                        <button
                           key={type}
                           onClick={() => setFilterType(type)}
                           className={`px-2 py-1 rounded text-[10px] font-medium uppercase transition-colors whitespace-nowrap border ${
                              filterType === type 
                              ? 'bg-slate-700 text-white border-slate-600' 
                              : 'bg-transparent text-slate-500 border-slate-800 hover:border-slate-600'
                           }`}
                        >
                           {type}
                        </button>
                     ))}
                  </div>
               </div>

               {/* List */}
               <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 pr-1">
                  {sortedEvents.length === 0 ? (
                     <div className="text-center py-10 text-slate-500 text-sm">
                        <div className="flex flex-col items-center">
                           <CalendarIcon className="w-10 h-10 mb-2 opacity-30" />
                           <p>Nenhum evento encontrado</p>
                        </div>
                     </div>
                  ) : (
                     sortedEvents.map(event => (
                        <div 
                           key={event.id} 
                           className="p-3 bg-slate-800/40 border border-slate-700/50 rounded-xl hover:bg-slate-800 hover:border-slate-600 transition-all group relative"
                        >
                           <div className="flex justify-between items-start mb-1">
                              <span className={`text-[10px] px-2 py-0.5 rounded border ${getEventTypeColor(event.type)} uppercase font-bold tracking-wider`}>
                                 {event.type}
                              </span>
                              {event.status === 'completed' && <CheckCircle2 size={14} className="text-emerald-500" />}
                           </div>
                           
                           <h4 className="text-sm font-semibold text-slate-200 mb-1">{event.title}</h4>
                           
                           <div className="space-y-1 text-xs text-slate-400">
                              <div className="flex items-center gap-1">
                                 <CalendarIcon size={12} /> 
                                 {new Date(event.date).toLocaleDateString('pt-BR')}
                                 {event.time && <span className="text-slate-500 ml-1">às {event.time}</span>}
                              </div>
                              {event.location && (
                                 <div className="flex items-center gap-1">
                                    <MapPin size={12} /> {event.location}
                                 </div>
                              )}
                              {event.description && (
                                 <p className="text-slate-500 mt-2 line-clamp-2 italic">{event.description}</p>
                              )}
                           </div>

                           {/* Hover Actions */}
                           <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                              <button onClick={() => onEditEvent(event)} className="p-1.5 text-slate-400 hover:text-indigo-400 bg-slate-900 rounded shadow hover:bg-indigo-500/10 transition-colors" title="Editar">
                                 <Edit size={12} />
                              </button>
                              <button onClick={() => onDeleteEvent(event.id)} className="p-1.5 text-slate-400 hover:text-rose-400 bg-slate-900 rounded shadow hover:bg-rose-500/10 transition-colors" title="Excluir">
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
    </div>
  );
};
