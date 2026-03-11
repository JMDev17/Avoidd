import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { 
  Zap, 
  MessageCircle, 
  Bell, 
  Plus,
  Box,
  Settings,
  ArrowRight,
  Clock
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cx(...args: (string | undefined | null | false)[]) {
  return twMerge(clsx(args));
}

const TABS = [
  { id: 'planos', label: 'Planos & Combos', icon: Box },
  { id: 'automacoes', label: 'Automações', icon: Zap },
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
  { id: 'lembretes', label: 'Lembretes', icon: Bell },
];

const mockPlanos = [
  { id: 1, name: 'Assinatura Cabelo & Barba', price: 'R$ 150/mês', activeUsers: 45, status: 'Ativo', featured: true },
  { id: 2, name: 'Combo Noivo', price: 'R$ 380', activeUsers: 2, status: 'Ativo', featured: false },
  { id: 3, name: 'Pacote 4 Cortes', price: 'R$ 200', activeUsers: 120, status: 'Ativo', featured: false },
];

const mockAutomacoes = [
  { id: 1, trigger: 'Lembrete de Agendamento', action: 'Enviar WhatsApp 24h antes', status: 'Ativo' },
  { id: 2, trigger: 'Cliente Ausente (60+ dias)', action: 'Enviar Oferta de Retorno 15% OFF', status: 'Ativo' },
  { id: 3, trigger: 'Aniversariante do Dia', action: 'Enviar Mensagem Parabéns + Brinde', status: 'Ativo' },
  { id: 4, trigger: 'Pós-atendimento', action: 'Pesquisa de Avaliação do Barbeiro', status: 'Pausado' },
];

function PlanosTab() {
  return (
    <div className="space-y-6 tab-content">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-heading font-semibold text-textMain">Gerenciar Combos</h3>
        <button className="px-4 py-2 bg-textMain text-background rounded-xl text-sm font-semibold hover:bg-textMuted transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" /> Novo Plano
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockPlanos.map(plano => (
          <div key={plano.id} className={cx(
            "bg-surface border rounded-2xl p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform",
            plano.featured ? "border-accent/40 shadow-[0_4px_20px_rgba(250,204,21,0.05)]" : "border-border"
          )}>
            {plano.featured && (
              <div className="absolute top-0 right-0 bg-accent text-background text-[10px] font-mono font-bold px-3 py-1 rounded-bl-xl">
                DESTAQUE
              </div>
            )}
            <h4 className="text-lg font-semibold text-textMain mb-2">{plano.name}</h4>
            <div className="text-3xl font-heading font-bold text-textMain mb-4">{plano.price}</div>
            
            <div className="flex justify-between items-center text-sm font-mono border-t border-border/50 pt-4 mt-4">
              <span className="text-textMuted">{plano.activeUsers} assinantes</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                {plano.status}
              </span>
            </div>
            
            <button className="mt-6 w-full py-2.5 border border-border rounded-xl text-textMuted font-medium hover:border-accent hover:text-accent transition-colors flex items-center justify-center gap-2">
              <Settings className="w-4 h-4" /> Configurar
            </button>
          </div>
        ))}

        <div className="bg-background border border-border border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-surface transition-colors min-h-[240px]">
          <div className="w-12 h-12 rounded-full bg-surface border border-border flex items-center justify-center mb-4 text-textMuted">
            <Plus className="w-6 h-6" />
          </div>
          <h4 className="text-textMain font-semibold">Criar Nova Oferta</h4>
          <p className="text-sm text-textMuted mt-2 font-sans">Assinaturas, pacotes ou combos</p>
        </div>
      </div>
    </div>
  );
}

function AutomacoesTab() {
  return (
    <div className="space-y-6 tab-content bg-surface border border-border rounded-2xl p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-heading font-semibold text-textMain flex items-center gap-2">
            <Zap className="w-5 h-5 text-accent" /> 
            Regras de Automação
          </h3>
          <p className="text-sm font-mono text-textMuted mt-1">Acionamentos operacionais em background</p>
        </div>
        <button className="px-4 py-2 border border-border text-textMain rounded-xl text-sm font-medium hover:border-accent hover:text-accent transition-colors flex items-center gap-2">
          Nova Regra
        </button>
      </div>

      <div className="space-y-4">
        {mockAutomacoes.map(auto => (
          <div key={auto.id} className="flex flex-col md:flex-row md:items-center justify-between p-5 border border-border rounded-xl bg-background group hover:border-border/80 transition-colors gap-4">
            <div className="flex items-center gap-6">
              <div className="hidden md:flex flex-col items-center text-textMuted group-hover:text-accent transition-colors">
                <Clock className="w-5 h-5 mb-1" />
                <ArrowRight className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-mono text-textMuted block mb-1">Gatilho (Se)</span>
                <span className="text-sm font-medium text-textMain">{auto.trigger}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2 md:gap-6 ml-0 md:ml-4 pl-0 md:pl-4 border-l-0 md:border-l border-border">
              <div className="flex-1">
                <span className="text-xs font-mono text-textMuted block mb-1">Ação (Então)</span>
                <span className="text-sm text-textMain font-medium">{auto.action}</span>
              </div>
              <div className="text-right ml-auto">
                <div className={cx(
                  "w-10 h-6 rounded-full relative cursor-pointer transition-colors",
                  auto.status === 'Ativo' ? "bg-accent" : "bg-border"
                )}>
                  <div className={cx(
                    "absolute top-1 w-4 h-4 bg-background rounded-full transition-transform",
                    auto.status === 'Ativo' ? "left-1 translate-x-4" : "left-1"
                  )}></div>
                </div>
              </div>
            </div>
          </div>
        ))}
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

export function Operacoes() {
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
          <h2 className="text-3xl font-heading font-bold text-textMain tracking-tight">Operações</h2>
          <p className="text-sm text-textMuted mt-1 font-mono uppercase tracking-widest">Motor & Automações</p>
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
        {activeTab === 'planos' && <PlanosTab />}
        {activeTab === 'automacoes' && <AutomacoesTab />}
        {activeTab === 'whatsapp' && <EmConstrucao title="Central WhatsApp" />}
        {activeTab === 'lembretes' && <EmConstrucao title="Lembretes Sistema" />}
      </div>
    </div>
  );
}
