import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { 
  Package, 
  ShoppingCart, 
  AlertTriangle, 
  ArrowDownUp,
  Search,
  Filter,
  Plus,
  MoreVertical
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cx(...args: (string | undefined | null | false)[]) {
  return twMerge(clsx(args));
}

const TABS = [
  { id: 'produtos', label: 'Produtos', icon: Package },
  { id: 'movimentacoes', label: 'Movimentações', icon: ArrowDownUp },
  { id: 'compras', label: 'Lista de Compras', icon: ShoppingCart },
  { id: 'alertas', label: 'Alertas', icon: AlertTriangle },
];

const mockProducts = [
  { id: 1, name: 'Pomada Efeito Matte', sku: 'PRD-001', category: 'Finalizadores', stock: 45, minStock: 15, price: 'R$ 65,00', status: 'Em Estoque' },
  { id: 2, name: 'Óleo para Barba (Blend VIP)', sku: 'PRD-002', category: 'Cuidados', stock: 12, minStock: 20, price: 'R$ 89,00', status: 'Baixo Estoque' },
  { id: 3, name: 'Shampoo Mentolado 1L', sku: 'PRD-003', category: 'Lavatório', stock: 2, minStock: 5, price: 'R$ 120,00', status: 'Crítico' },
  { id: 4, name: 'Lâminas Gilette (Caixa)', sku: 'PRD-004', category: 'Uso Interno', stock: 8, minStock: 10, price: 'R$ 45,00', status: 'Baixo Estoque' },
  { id: 5, name: 'Balm Refrescante', sku: 'PRD-005', category: 'Cuidados', stock: 30, minStock: 10, price: 'R$ 55,00', status: 'Em Estoque' },
];

function ProdutosTab() {
  return (
    <div className="space-y-6 tab-content bg-surface border border-border rounded-2xl p-6 lg:p-8">
      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-6">
        <div className="flex items-center gap-3 w-full lg:w-[400px]">
          <div className="relative group w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-textMuted" />
            <input 
              type="text" 
              placeholder="Buscar por nome ou SKU" 
              className="w-full bg-background border border-border rounded-xl py-2 pl-9 pr-4 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/20 transition-all font-sans text-textMain"
            />
          </div>
          <button className="p-2 border border-border rounded-xl hover:border-accent transition-colors bg-background text-textMuted hover:text-accent flex-shrink-0">
            <Filter className="w-4 h-4" />
          </button>
        </div>
        <button className="px-4 py-2 bg-textMain text-background rounded-xl text-sm font-semibold hover:bg-textMuted transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" /> Novo Produto
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border text-xs font-mono uppercase tracking-wider text-textMuted">
              <th className="pb-3 font-medium">Produto</th>
              <th className="pb-3 font-medium">Categoria</th>
              <th className="pb-3 font-medium text-right">Estoque</th>
              <th className="pb-3 font-medium text-right">Preço</th>
              <th className="pb-3 font-medium text-right">Status</th>
              <th className="pb-3 font-medium text-center">Ações</th>
            </tr>
          </thead>
          <tbody>
            {mockProducts.map((prd) => (
              <tr key={prd.id} className="border-b border-border/50 last:border-0 hover:bg-surfaceHover transition-colors cursor-pointer group">
                <td className="py-4">
                  <span className="text-sm font-medium text-textMain block group-hover:text-accent transition-colors">{prd.name}</span>
                  <span className="text-xs text-textMuted font-mono">{prd.sku}</span>
                </td>
                <td className="py-4 text-sm text-textMuted">{prd.category}</td>
                <td className="py-4 text-right">
                  <span className="text-sm font-bold text-textMain">{prd.stock}</span>
                  <span className="text-[10px] text-textMuted block font-mono">Min: {prd.minStock}</span>
                </td>
                <td className="py-4 text-sm font-mono text-textMuted text-right">{prd.price}</td>
                <td className="py-4 text-right">
                  <span className={cx(
                    "px-2 py-1 rounded text-[10px] font-mono uppercase tracking-wider",
                    prd.status === 'Em Estoque' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                    prd.status === 'Baixo Estoque' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                    'bg-red-500/10 text-red-400 border border-red-500/20'
                  )}>
                    {prd.status}
                  </span>
                </td>
                <td className="py-4 text-textMuted text-center">
                  <button className="p-1 hover:text-accent transition-colors inline-block">
                    <MoreVertical className="w-5 h-5" />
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
    <div className="tab-content bg-surface border border-border rounded-2xl p-12 text-center mt-6">
      <h3 className="text-2xl font-heading font-semibold text-textMain mb-2">{title}</h3>
      <p className="text-sm font-mono text-textMuted">Módulo em desenvolvimento visual.</p>
    </div>
  );
}

export function Estoque() {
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
          <h2 className="text-3xl font-heading font-bold text-textMain tracking-tight">Estoque</h2>
          <p className="text-sm text-textMuted mt-1 font-mono uppercase tracking-widest">Insumos & Produtos</p>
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
        {activeTab === 'produtos' && <ProdutosTab />}
        {activeTab === 'movimentacoes' && <EmConstrucao title="Histórico de Movimentações" />}
        {activeTab === 'compras' && <EmConstrucao title="Sugestões de Compra" />}
        {activeTab === 'alertas' && <EmConstrucao title="Alertas de Ruptura" />}
      </div>
    </div>
  );
}
