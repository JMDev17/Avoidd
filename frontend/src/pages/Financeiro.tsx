import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  CreditCard, 
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Download,
  Plus
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cx(...args: (string | undefined | null | false)[]) {
  return twMerge(clsx(args));
}

const TABS = [
  { id: 'visao-geral', label: 'Visão Geral', icon: Wallet },
  { id: 'receitas', label: 'Receitas', icon: TrendingUp },
  { id: 'despesas', label: 'Despesas', icon: TrendingDown },
  { id: 'relatorios', label: 'Relatórios', icon: DollarSign },
];

const mockTransactions = [
  { id: 1, type: 'income', title: 'Corte + Barba (João M.)', category: 'Serviço', amount: '+ R$ 120,00', date: 'Hoje, 14:30', method: 'PIX', status: 'Pago' },
  { id: 2, type: 'expense', title: 'Compra Gilette/Navalhas', category: 'Estoque', amount: '- R$ 350,00', date: 'Hoje, 10:15', method: 'Cartão de Crédito', status: 'Pago' },
  { id: 3, type: 'income', title: 'Assinatura Premium (Lucas F.)', category: 'Plano', amount: '+ R$ 150,00', date: 'Ontem, 16:40', method: 'Cartão de Crédito', status: 'Pago' },
  { id: 4, type: 'income', title: 'Pomada Matte', category: 'Produto', amount: '+ R$ 65,00', date: 'Ontem, 11:20', method: 'Dinheiro', status: 'Pago' },
  { id: 5, type: 'expense', title: 'Conta de Energia', category: 'Custo Fixo', amount: '- R$ 420,00', date: '12/03/2026', method: 'Boleto', status: 'Pendente' },
];

function VisaoGeralTab() {
  return (
    <div className="space-y-6 tab-content">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface border border-border rounded-2xl p-6 lg:p-8 relative overflow-hidden group hover:border-emerald-500/30 transition-colors">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <ArrowUpRight className="w-12 h-12 text-emerald-500" />
          </div>
          <h4 className="text-sm font-mono text-textMuted mb-2 uppercase tracking-wider">Entradas do Mês</h4>
          <div className="text-3xl font-heading font-bold text-textMain mb-2">R$ 14.250</div>
          <p className="text-xs font-mono text-emerald-400">+12% vs mês passado</p>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-6 lg:p-8 relative overflow-hidden group hover:border-red-500/30 transition-colors">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <ArrowDownRight className="w-12 h-12 text-red-500" />
          </div>
          <h4 className="text-sm font-mono text-textMuted mb-2 uppercase tracking-wider">Saídas do Mês</h4>
          <div className="text-3xl font-heading font-bold text-textMain mb-2">R$ 3.840</div>
          <p className="text-xs font-mono text-red-400">-5% vs mês passado</p>
        </div>

        <div className="bg-accent/10 border border-accent/20 rounded-2xl p-6 lg:p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity">
            <Wallet className="w-12 h-12 text-accent" />
          </div>
          <h4 className="text-sm font-mono text-textMain mb-2 uppercase tracking-wider">Saldo em Conta</h4>
          <div className="text-3xl font-heading font-bold text-textMain mb-2">R$ 10.410</div>
          <p className="text-xs font-mono text-textMain/80">Livre para saque</p>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-2xl p-6 lg:p-8 mt-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-heading font-semibold text-textMain">Últimas Movimentações</h3>
          <div className="flex gap-2">
            <button className="p-2 border border-border rounded-xl hover:bg-background text-textMuted hover:text-textMain transition-colors">
              <Filter className="w-4 h-4" />
            </button>
            <button className="hidden md:flex px-4 py-2 border border-border rounded-xl text-sm font-medium hover:bg-background text-textMuted hover:text-textMain transition-colors items-center gap-2">
              <Download className="w-4 h-4" /> Exportar
            </button>
            <button className="px-4 py-2 bg-textMain text-background rounded-xl text-sm font-semibold hover:bg-textMuted transition-colors flex items-center gap-2">
              <Plus className="w-4 h-4" /> Nova
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border text-xs font-mono uppercase tracking-wider text-textMuted">
                <th className="pb-3 font-medium">Data</th>
                <th className="pb-3 font-medium">Descrição</th>
                <th className="pb-3 font-medium">Categoria</th>
                <th className="pb-3 font-medium">Método</th>
                <th className="pb-3 font-medium text-right">Valor</th>
                <th className="pb-3 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockTransactions.map((tx) => (
                <tr key={tx.id} className="border-b border-border/50 last:border-0 hover:bg-surfaceHover transition-colors cursor-pointer group">
                  <td className="py-4 text-sm font-mono text-textMuted">{tx.date}</td>
                  <td className="py-4">
                    <span className="text-sm font-medium text-textMain block group-hover:text-accent transition-colors">{tx.title}</span>
                  </td>
                  <td className="py-4 text-sm text-textMuted">{tx.category}</td>
                  <td className="py-4">
                    <span className="text-xs font-mono px-2 py-1 bg-background border border-border rounded text-textMuted">
                      {tx.method}
                    </span>
                  </td>
                  <td className={cx(
                    "py-4 text-sm font-mono font-bold text-right",
                    tx.type === 'income' ? 'text-emerald-400' : 'text-red-400'
                  )}>
                    {tx.amount}
                  </td>
                  <td className="py-4 text-right">
                    <span className={cx(
                      "text-xs font-mono uppercase tracking-wider px-2 py-1 rounded",
                      tx.status === 'Pago' 
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    )}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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

export function Financeiro() {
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
          <h2 className="text-3xl font-heading font-bold text-textMain tracking-tight">Financeiro</h2>
          <p className="text-sm text-textMuted mt-1 font-mono uppercase tracking-widest">Controle & Resultados</p>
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
        {activeTab === 'visao-geral' && <VisaoGeralTab />}
        {activeTab === 'receitas' && <EmConstrucao title="Gestão de Receitas" />}
        {activeTab === 'despesas' && <EmConstrucao title="Controle de Despesas" />}
        {activeTab === 'relatorios' && <EmConstrucao title="Relatórios Financeiros" />}
      </div>
    </div>
  );
}
