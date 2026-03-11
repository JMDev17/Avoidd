import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { 
  Building2, 
  Settings2, 
  Palette, 
  Link as LinkIcon,
  CreditCard,
  ShieldCheck,
  Smartphone
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cx(...args: (string | undefined | null | false)[]) {
  return twMerge(clsx(args));
}

const TABS = [
  { id: 'estabelecimento', label: 'Estabelecimento', icon: Building2 },
  { id: 'agenda', label: 'Pref. de Agenda', icon: Settings2 },
  { id: 'pagamentos', label: 'Pagamentos', icon: CreditCard },
  { id: 'online', label: 'Agendamento Online', icon: Smartphone },
  { id: 'integracoes', label: 'Integrações', icon: LinkIcon },
];

function EstabelecimentoTab() {
  return (
    <div className="space-y-8 tab-content max-w-4xl">
      <div className="bg-surface border border-border rounded-2xl p-6 lg:p-8">
        <h3 className="text-xl font-heading font-semibold text-textMain mb-6 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-accent" />
          Dados da Barbearia
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-mono text-textMuted uppercase tracking-wider">Nome do Estabelecimento *</label>
            <input 
              type="text" 
              defaultValue="Charme Chave Barbearia"
              className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/20 transition-all text-textMain"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-mono text-textMuted uppercase tracking-wider">CNPJ</label>
            <input 
              type="text" 
              defaultValue="00.000.000/0001-00"
              className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/20 transition-all font-mono text-textMain"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-mono text-textMuted uppercase tracking-wider">Telefone Principal</label>
            <input 
              type="text" 
              defaultValue="(11) 99999-9999"
              className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/20 transition-all font-mono text-textMain"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-mono text-textMuted uppercase tracking-wider">Email de Contato</label>
            <input 
              type="email" 
              defaultValue="contato@charmechave.com"
              className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/20 transition-all text-textMain"
            />
          </div>
        </div>

        <div className="mt-6 space-y-2">
          <label className="text-xs font-mono text-textMuted uppercase tracking-wider">Endereço Completo</label>
          <input 
            type="text" 
            defaultValue="Av. Paulista, 1000 - Bela Vista, São Paulo - SP"
            className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/20 transition-all text-textMain"
          />
        </div>
      </div>

      <div className="bg-surface border border-border rounded-2xl p-6 lg:p-8">
        <h3 className="text-xl font-heading font-semibold text-textMain mb-6 flex items-center gap-2">
          <Palette className="w-5 h-5 text-accent" />
          Identidade Visual
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="text-xs font-mono text-textMuted uppercase tracking-wider block mb-4">Logo do Estabelecimento</label>
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-2xl bg-background border border-border flex items-center justify-center overflow-hidden">
                <span className="text-3xl font-heading font-bold text-textMain">CC</span>
              </div>
              <button className="px-4 py-2 border border-border rounded-xl text-sm font-medium hover:border-accent hover:text-accent transition-colors">
                Alterar Logo
              </button>
            </div>
          </div>

          <div>
            <label className="text-xs font-mono text-textMuted uppercase tracking-wider block mb-4">Cor Principal</label>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent border border-border shadow-sm"></div>
              <input 
                type="text" 
                defaultValue="#FACC15"
                className="w-32 bg-background border border-border rounded-xl px-4 py-2 text-sm focus:border-accent focus:outline-none font-mono text-textMain"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button className="px-6 py-3 bg-textMain text-background rounded-xl text-sm font-bold hover:bg-textMuted transition-colors flex items-center gap-2 shadow-sm relative overflow-hidden group">
          <span className="relative z-10 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            Salvar Alterações
          </span>
        </button>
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

export function Configuracoes() {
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
          <h2 className="text-3xl font-heading font-bold text-textMain tracking-tight">Configurações</h2>
          <p className="text-sm text-textMuted mt-1 font-mono uppercase tracking-widest">Ajustes & Preferências</p>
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
        {activeTab === 'estabelecimento' && <EstabelecimentoTab />}
        {activeTab === 'agenda' && <EmConstrucao title="Regras de Agendamento" />}
        {activeTab === 'pagamentos' && <EmConstrucao title="Gateway e Taxas" />}
        {activeTab === 'online' && <EmConstrucao title="Link de Agendamento" />}
        {activeTab === 'integracoes' && <EmConstrucao title="APIs e Webhooks" />}
      </div>
    </div>
  );
}
