import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { 
  CalendarClock, 
  Users, 
  AlertCircle, 
  Link as LinkIcon, 
  History,
  Filter,
  Plus,
  ChevronLeft,
  ChevronRight,
  Clock,
  Search,
  Copy,
  CheckCircle2,
  XCircle,
  TrendingDown
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cx(...args: (string | undefined | null | false)[]) {
  return twMerge(clsx(args));
}

const TABS = [
  { id: 'visao-geral', label: 'Visão Geral', icon: CalendarClock },
  { id: 'fila', label: 'Fila de Espera', icon: Users },
  { id: 'noshow', label: 'No-Show', icon: AlertCircle },
  { id: 'links', label: 'Links de Agendamento', icon: LinkIcon },
  { id: 'historico', label: 'Histórico', icon: History },
];

// --- Sub Tab Components ---

function VisaoGeralTab() {
  const TIMES = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
  return (
    <div className="space-y-6 tab-content bg-surface border border-border rounded-2xl p-6 lg:p-8">
      {/* Date Control */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <div className="flex items-center gap-4 bg-background border border-border rounded-xl p-1">
          <button className="p-2 text-textMuted hover:text-textMain hover:bg-surface rounded-lg transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="font-heading font-semibold text-textMain min-w-[140px] text-center">Hoje, 24 Out</span>
          <button className="p-2 text-textMuted hover:text-textMain hover:bg-surface rounded-lg transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none px-4 py-2 border border-border rounded-xl text-sm font-medium hover:border-accent/50 text-textMuted hover:text-textMain transition-colors flex items-center justify-center gap-2">
            <Filter className="w-4 h-4" /> Filtros
          </button>
          <button className="flex-1 sm:flex-none px-4 py-2 bg-accent text-background rounded-xl text-sm font-semibold hover:bg-accentHover transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(250,204,21,0.15)] magnetic-button">
            <Plus className="w-4 h-4" /> Novo
          </button>
        </div>
      </div>

      {/* Timeline View */}
      <div className="bg-background border border-border rounded-2xl p-2 md:p-6 overflow-x-auto relative min-h-[500px]">
        {/* Helper Line for Current Time */}
        <div className="absolute left-0 right-0 top-[35%] h-px bg-accent/40 z-10 hidden md:block">
          <div className="absolute left-0 -translate-y-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent"></div>
          <span className="absolute left-4 -top-5 text-[10px] font-mono text-accent bg-background px-1">AGORA 11:20</span>
        </div>

        <div className="min-w-[700px]">
          {/* Header Barbeiros */}
          <div className="flex ml-20 mb-4 pb-4 border-b border-border">
            {['Vitor', 'Lucas', 'Thiago'].map((barbeiro, i) => (
              <div key={i} className="flex-1 text-center font-heading font-medium text-textMain">{barbeiro}</div>
            ))}
          </div>

          {/* Time Slots */}
          <div className="space-y-4">
            {TIMES.map(time => (
              <div key={time} className="flex group">
                <div className="w-20 text-sm font-mono text-textMuted pt-2">{time}</div>
                <div className="flex-1 flex gap-4 pr-4">
                  {/* Mock Blocks */}
                  {[1, 2, 3].map(col => (
                    <div key={col} className="flex-1 relative min-h-[60px] border-l border-border/30 group-hover:bg-surface/30 transition-colors p-1 rounded">
                      {(time === '10:00' && col === 1) && (
                        <div className="absolute inset-1 bg-surface border border-accent/20 rounded-xl p-3 shadow-lg z-20 cursor-pointer hover:border-accent/60 transition-colors">
                          <p className="font-semibold text-textMain text-sm">Roberto C.</p>
                          <p className="text-xs font-mono text-textMuted mt-1 w-full truncate">Corte + Barba Terapia</p>
                        </div>
                      )}
                      {(time === '11:00' && col === 2) && (
                         <div className="absolute inset-1 bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 shadow-lg z-20 cursor-pointer">
                           <p className="font-semibold text-amber-500 text-sm">Felipe S.</p>
                           <p className="text-xs font-mono text-amber-500/70 mt-1">Luzes (Atrasado)</p>
                         </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FilaEsperaTab() {
  const mockFila = [
    { id: 1, name: 'Marcos Almeida', arrival: '10:45', waitTime: '35 min', service: 'Corte', status: 'Aguardando', priority: 'Alta' },
    { id: 2, name: 'Cliente Avulso', arrival: '11:00', waitTime: '20 min', service: 'Barba', status: 'Aguardando', priority: 'Normal' },
  ];

  return (
    <div className="space-y-6 tab-content bg-surface border border-border rounded-2xl p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-heading font-semibold text-textMain">Clientes na Fila (2)</h3>
        <button className="px-4 py-2 border border-border text-textMain rounded-xl text-sm font-medium hover:border-accent hover:text-accent transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" /> Adicionar à Fila
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border text-xs font-mono uppercase tracking-wider text-textMuted">
              <th className="pb-3 font-medium">Cliente</th>
              <th className="pb-3 font-medium">Chegada</th>
              <th className="pb-3 font-medium">Tempo de Espera</th>
              <th className="pb-3 font-medium">Serviço Desejado</th>
              <th className="pb-3 font-medium text-right">Ação</th>
            </tr>
          </thead>
          <tbody>
            {mockFila.map((row) => (
              <tr key={row.id} className="border-b border-border/50 last:border-0 hover:bg-surfaceHover transition-colors">
                <td className="py-4">
                  <span className="text-sm font-medium text-textMain block flexitems-center gap-2">
                    {row.name}
                    {row.priority === 'Alta' && <span className="px-1.5 py-0.5 rounded bg-accent/10 border border-accent/20 text-accent text-[10px] uppercase font-mono tracking-widest ml-2">VIP</span>}
                  </span>
                </td>
                <td className="py-4 text-sm font-mono text-textMuted">{row.arrival}</td>
                <td className="py-4 text-sm font-mono text-amber-500 font-medium animate-pulse">{row.waitTime}</td>
                <td className="py-4 text-sm text-textMuted">{row.service}</td>
                <td className="py-4 flex justify-end gap-2">
                  <button className="p-2 rounded bg-background border border-border text-emerald-400 hover:border-emerald-500/30 hover:bg-emerald-500/10 transition-colors" title="Iniciar Atendimento">
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded bg-background border border-border text-red-400 hover:border-red-500/30 hover:bg-red-500/10 transition-colors" title="Remover da Fila">
                    <XCircle className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function EmConstrucao({ title }: { title: string }) {
  return (
    <div className="tab-content bg-surface border border-border rounded-2xl p-12 text-center">
      <h3 className="text-2xl font-heading font-semibold text-textMain mb-2">{title}</h3>
      <p className="text-sm font-mono text-textMuted">Módulo sendo refinado visualmente.</p>
    </div>
  );
}

export function Agenda() {
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animation for tab transition
    if (contentRef.current) {
      gsap.fromTo(
        '.tab-content',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }
      );
    }
  }, [activeTab]);

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-heading font-bold text-textMain tracking-tight">Agenda</h2>
          <p className="text-sm text-textMuted mt-1 font-mono uppercase tracking-widest">Controle de Horários & Fluxo</p>
        </div>
      </div>

      {/* Internal Tabs Navigation */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-4">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cx(
              "px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 border",
              activeTab === tab.id 
                ? "bg-textMain text-background border-textMain shadow-sm" 
                : "bg-surface border-border text-textMuted hover:text-textMain hover:border-border/80"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content Area */}
      <div ref={contentRef}>
        {activeTab === 'visao-geral' && <VisaoGeralTab />}
        {activeTab === 'fila' && <FilaEsperaTab />}
        {activeTab === 'noshow' && <EmConstrucao title="Gestão de No-Show e Faltas" />}
        {activeTab === 'links' && <EmConstrucao title="Links de Agendamento Online" />}
        {activeTab === 'historico' && <EmConstrucao title="Histórico Global da Barbearia" />}
      </div>
    </div>
  );
}
