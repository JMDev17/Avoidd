import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { 
  Users, 
  RotateCcw, 
  Cake, 
  Activity, 
  Gift, 
  History,
  Search,
  Filter,
  MoreVertical,
  Plus,
  Star
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cx(...args: (string | undefined | null | false)[]) {
  return twMerge(clsx(args));
}

const TABS = [
  { id: 'todos', label: 'Todos os Clientes', icon: Users },
  { id: 'recorrencia', label: 'Recorrência', icon: RotateCcw },
  { id: 'aniversariantes', label: 'Aniversariantes', icon: Cake },
  { id: 'reativacao', label: 'Reativação', icon: Activity },
  { id: 'planos', label: 'Planos Vinculados', icon: Gift },
  { id: 'historico', label: 'Histórico', icon: History },
];

const mockClientesData = [
  { id: 1, name: 'Marcos Almeida', phone: '(11) 99999-1111', lastVisit: 'Há 12 dias', totalVisits: 45, spent: 'R$ 2.450', status: 'VIP', favorite: 'Vitor' },
  { id: 2, name: 'Roberto Santana', phone: '(11) 98888-2222', lastVisit: 'Há 45 dias', totalVisits: 12, spent: 'R$ 840', status: 'Atenção', favorite: 'Lucas' },
  { id: 3, name: 'Felipe Costa', phone: '(11) 97777-3333', lastVisit: 'Há 3 dias', totalVisits: 8, spent: 'R$ 560', status: 'Normal', favorite: 'Thiago' },
  { id: 4, name: 'João Silva', phone: '(11) 96666-4444', lastVisit: 'Há 120 dias', totalVisits: 3, spent: 'R$ 210', status: 'Ausente', favorite: 'Vitor' },
];

// Sub-components for Tabs
function TodosTab() {
  return (
    <div className="space-y-6 tab-content bg-surface border border-border rounded-2xl p-6 lg:p-8">
      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-6">
        <div className="flex items-center gap-3 w-full lg:w-[400px]">
          <div className="relative group w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-textMuted" />
            <input 
              type="text" 
              placeholder="Buscar por nome ou telefone" 
              className="w-full bg-background border border-border rounded-xl py-2 pl-9 pr-4 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/20 transition-all font-sans text-textMain"
            />
          </div>
          <button className="p-2 border border-border rounded-xl hover:border-accent transition-colors bg-background text-textMuted hover:text-accent flex-shrink-0">
            <Filter className="w-4 h-4" />
          </button>
        </div>
        <button className="px-4 py-2 bg-textMain text-background rounded-xl text-sm font-semibold hover:bg-textMuted transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" /> Novo Cliente
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border text-xs font-mono uppercase tracking-wider text-textMuted">
              <th className="pb-3 font-medium">Cliente</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium">Última Visita</th>
              <th className="pb-3 font-medium">Total Gasto</th>
              <th className="pb-3 font-medium">Preferência</th>
              <th className="pb-3 font-medium">Ação</th>
            </tr>
          </thead>
          <tbody>
            {mockClientesData.map((row) => (
              <tr key={row.id} className="border-b border-border/50 last:border-0 hover:bg-surfaceHover transition-colors cursor-pointer group">
                <td className="py-4">
                  <span className="text-sm font-medium text-textMain block group-hover:text-accent transition-colors">{row.name}</span>
                  <span className="text-xs text-textMuted font-mono">{row.phone}</span>
                </td>
                <td className="py-4">
                  <span className={cx(
                    "px-2 py-1 rounded text-[10px] font-mono uppercase tracking-wider",
                    row.status === 'VIP' ? 'bg-accent/10 text-accent border border-accent/20' : 
                    row.status === 'Atenção' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                    row.status === 'Ausente' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                    'bg-background border border-border text-textMuted'
                  )}>
                    {row.status === 'VIP' && <Star className="w-3 h-3 inline mr-1 pb-0.5" />}
                    {row.status}
                  </span>
                </td>
                <td className="py-4 text-sm font-mono text-textMuted">{row.lastVisit}</td>
                <td className="py-4 text-sm font-mono text-emerald-400 font-medium">{row.spent}
                  <span className="text-[10px] text-textMuted block font-sans">em {row.totalVisits} visitas</span>
                </td>
                <td className="py-4 text-sm text-textMuted">{row.favorite}</td>
                <td className="py-4 text-textMuted">
                  <MoreVertical className="w-5 h-5 hover:text-accent transition-colors" />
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
      <p className="text-sm font-mono text-textMuted">Módulo em desenvolvimento visual.</p>
    </div>
  );
}

export function Clientes() {
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-heading font-bold text-textMain tracking-tight">Clientes</h2>
          <p className="text-sm text-textMuted mt-1 font-mono uppercase tracking-widest">CRM & Retenção</p>
        </div>
      </div>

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

      <div ref={contentRef}>
        {activeTab === 'todos' && <TodosTab />}
        {activeTab === 'recorrencia' && <EmConstrucao title="Gestão de Recorrência" />}
        {activeTab === 'aniversariantes' && <EmConstrucao title="Aniversariantes do Mês" />}
        {activeTab === 'reativacao' && <EmConstrucao title="Campanhas de Reativação" />}
        {activeTab === 'planos' && <EmConstrucao title="Pacotes e Assinaturas" />}
        {activeTab === 'historico' && <EmConstrucao title="Histórico Completo" />}
      </div>
    </div>
  );
}
