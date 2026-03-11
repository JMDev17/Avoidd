import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { 
  Users, 
  CalendarCheck, 
  Settings, 
  Award,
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
  { id: 'equipe', label: 'Equipe', icon: Users },
  { id: 'comissoes', label: 'Comissões', icon: Award },
  { id: 'horarios', label: 'Horários de Trabalho', icon: CalendarCheck },
  { id: 'servicos', label: 'Serviços Vinculados', icon: Settings },
];

const mockBarbers = [
  { id: 1, name: 'Vitor Silva', role: 'Dono / Barbeiro Lead', rating: 4.9, servicesDone: 1240, status: 'Ativo', comission: '100%' },
  { id: 2, name: 'Lucas Freitas', role: 'Barbeiro Sênior', rating: 4.8, servicesDone: 850, status: 'Ativo', comission: '60%' },
  { id: 3, name: 'Thiago Mendes', role: 'Barbeiro Pleno', rating: 4.6, servicesDone: 320, status: 'Ativo', comission: '55%' },
];

function EquipeTab() {
  return (
    <div className="space-y-6 tab-content">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-heading font-semibold text-textMain">Profissionais</h3>
        <button className="px-4 py-2 bg-textMain text-background rounded-xl text-sm font-semibold hover:bg-textMuted transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" /> Novo Barbeiro
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockBarbers.map(barber => (
          <div key={barber.id} className="bg-surface border border-border rounded-2xl p-6 relative group hover:border-accent/30 transition-colors">
            <div className="absolute top-4 right-4">
              <button className="p-1 hover:text-accent text-textMuted transition-colors">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-border flex items-center justify-center text-xl font-heading font-bold text-textMain">
                {barber.name.charAt(0)}
              </div>
              <div>
                <h4 className="text-lg font-semibold text-textMain">{barber.name}</h4>
                <p className="text-sm font-mono text-accent">{barber.role}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-border/50">
              <div>
                <p className="text-xs font-mono text-textMuted uppercase tracking-wider mb-1">Avaliação</p>
                <p className="text-sm font-semibold text-textMain flex items-center gap-1">
                  <Star className="w-4 h-4 text-accent fill-accent" /> {barber.rating}
                </p>
              </div>
              <div>
                <p className="text-xs font-mono text-textMuted uppercase tracking-wider mb-1">Serviços</p>
                <p className="text-sm font-bold text-textMain">{barber.servicesDone}</p>
              </div>
              <div>
                <p className="text-xs font-mono text-textMuted uppercase tracking-wider mb-1">Comissão</p>
                <p className="text-sm font-mono text-emerald-400">{barber.comission}</p>
              </div>
              <div>
                <p className="text-xs font-mono text-textMuted uppercase tracking-wider mb-1">Status</p>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {barber.status}
                </span>
              </div>
            </div>
          </div>
        ))}

        <div className="bg-background border border-border border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-surface transition-colors min-h-[260px]">
          <div className="w-12 h-12 rounded-full bg-surface border border-border flex items-center justify-center mb-4 text-textMuted">
            <Plus className="w-6 h-6" />
          </div>
          <h4 className="text-textMain font-semibold">Adicionar Profissional</h4>
          <p className="text-sm text-textMuted mt-2 font-sans">Expanda sua equipe</p>
        </div>
      </div>
    </div>
  );
}

function EmConstrucao({ title }: { title: string }) {
  return (
    <div className="tab-content bg-surface border border-border rounded-2xl p-12 text-center mt-6">
      <h3 className="text-2xl font-heading font-semibold text-textMain mb-2">{title}</h3>
      <p className="text-sm font-mono text-textMuted">Módulo em desenvolvimento visual.</p>
    </div>
  );
}

export function Barbeiros() {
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
          <h2 className="text-3xl font-heading font-bold text-textMain tracking-tight">Equipe</h2>
          <p className="text-sm text-textMuted mt-1 font-mono uppercase tracking-widest">Organização & Comissões</p>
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
        {activeTab === 'equipe' && <EquipeTab />}
        {activeTab === 'comissoes' && <EmConstrucao title="Gerenciamento de Comissões" />}
        {activeTab === 'horarios' && <EmConstrucao title="Jornada de Trabalho" />}
        {activeTab === 'servicos' && <EmConstrucao title="Vínculo de Serviços" />}
      </div>
    </div>
  );
}
