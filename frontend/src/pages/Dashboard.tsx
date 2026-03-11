import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  TrendingUp,
  Users,
  CalendarClock,
  AlertCircle,
  Clock,
  ChevronRight,
  ArrowUpRight,
  Package,
  Cake,
  Activity,
  Bell
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cx(...args: (string | undefined | null | false)[]) {
  return twMerge(clsx(args));
}

// MOCK DATA
const metrics = [
  { label: 'Faturamento', value: 'R$ 12.450', trend: '+15%', trendType: 'positive', icon: TrendingUp },
  { label: 'Agendamentos', value: '142', trend: '+5%', trendType: 'positive', icon: CalendarClock },
  { label: 'Fila de Espera', value: '8', trend: 'Alta', trendType: 'warning', icon: Users },
  { label: 'No-Shows', value: '3', trend: '-2', trendType: 'positive', icon: AlertCircle },
];

const alerts = [
  { id: 1, type: 'birthday', message: 'João Silva, hoje.', icon: Cake, color: 'text-accent', bg: 'bg-accent/10', border: 'border-accent/20' },
  { id: 2, type: 'stock', message: 'Pomada Matte baixa (5 un).', icon: Package, color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/20' },
  { id: 3, type: 'recurrent', message: 'Lucas F. atrasado (15 dias).', icon: Activity, color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20' },
];

const todayAgenda = [
  { id: 1, time: '09:00', client: 'Marcos Almeida', service: 'Corte + Barba', status: 'Em andamento' },
  { id: 2, time: '10:00', client: 'Roberto C.', service: 'Corte', status: 'Confirmado' },
  { id: 3, time: '10:30', client: 'Felipe S.', service: 'Barba Terapia', status: 'Aguardando' },
  { id: 4, time: '11:30', client: 'Almoço', service: '', status: 'Bloqueio' },
];

export function Dashboard() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        '.stagger-item',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.5, ease: 'power3.out' }
      );
    }
  }, []);

  return (
    <div className="space-y-8" ref={containerRef}>
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 stagger-item">
        <div>
          <h2 className="text-3xl font-heading font-bold text-textMain tracking-tight">Bem-vindo, Vitor.</h2>
          <p className="text-sm text-textMuted mt-1 font-mono uppercase tracking-widest">Terça-feira, 24 de Outubro</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-accent text-background rounded-xl text-sm font-semibold hover:bg-accentHover transition-colors flex items-center gap-2 magnetic-button shadow-[0_0_15px_rgba(250,204,21,0.15)]">
            <CalendarClock className="w-4 h-4" /> Novo Agendamento
          </button>
        </div>
      </div>

      {/* METRICS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {metrics.map((metric, i) => (
          <div key={i} className="stagger-item bg-surface border border-border rounded-2xl p-6 relative overflow-hidden group hover:border-accent/40 transition-colors">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <metric.icon className="w-16 h-16 text-textMuted" />
            </div>
            
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-mono text-textMuted uppercase tracking-wider">{metric.label}</span>
              <span className={cx(
                "px-2 py-1 rounded text-xs font-mono font-medium",
                metric.trendType === 'positive' ? 'bg-emerald-500/10 text-emerald-400' :
                metric.trendType === 'warning' ? 'bg-amber-500/10 text-amber-400' :
                'bg-red-500/10 text-red-400'
              )}>
                {metric.trend}
              </span>
            </div>
            
            <div className="text-3xl font-heading font-bold text-textMain">{metric.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* AGENDA HOJE */}
        <div className="xl:col-span-2 space-y-6 stagger-item">
          <div className="bg-surface border border-border rounded-2xl p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-heading font-semibold text-textMain">Agenda Hoje</h3>
              <button className="text-sm font-medium text-accent hover:text-accentHover transition-colors flex items-center gap-1 group">
                Ver Agenda Completa <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            
            <div className="space-y-3">
              {todayAgenda.map((slot) => (
                <div key={slot.id} className="flex items-center gap-4 p-4 rounded-xl border border-border bg-background/50 hover:border-border/80 transition-colors">
                  <div className="text-lg font-mono text-textMuted font-medium w-16">{slot.time}</div>
                  
                  <div className="flex-1 min-w-0">
                    <p className={cx("font-medium truncate", slot.status === 'Bloqueio' ? "text-textMuted italic" : "text-textMain")}>
                      {slot.client}
                    </p>
                    {slot.service && <p className="text-sm text-textMuted font-mono truncate">{slot.service}</p>}
                  </div>
                  
                  <div className="hidden sm:block">
                    <span className={cx(
                      "px-3 py-1 rounded-full text-xs font-mono",
                      slot.status === 'Em andamento' ? "bg-accent/10 border border-accent/20 text-accent" :
                      slot.status === 'Confirmado' ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" :
                      slot.status === 'Aguardando' ? "bg-amber-500/10 border border-amber-500/20 text-amber-400" :
                      "bg-surface border border-border text-textMuted"
                    )}>
                      {slot.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* INSIGHTS RAPIDOS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface border border-border rounded-2xl p-6 hover:border-accent/30 transition-colors cursor-pointer group">
              <h4 className="text-sm font-mono text-textMuted uppercase tracking-wider mb-2">Reativação</h4>
              <div className="text-2xl font-heading font-bold text-textMain mb-1">12 Clientes</div>
              <p className="text-sm text-textMuted flex justify-between items-center">
                ausentes há +45 dias
                <ArrowUpRight className="w-4 h-4 group-hover:text-accent transition-colors" />
              </p>
            </div>
            <div className="bg-surface border border-border rounded-2xl p-6 hover:border-accent/30 transition-colors cursor-pointer group">
              <h4 className="text-sm font-mono text-textMuted uppercase tracking-wider mb-2">Combos Ativos</h4>
              <div className="text-2xl font-heading font-bold text-textMain mb-1">45 Assinaturas</div>
              <p className="text-sm text-textMuted flex justify-between items-center">
                +3 novas essa semana
                <ArrowUpRight className="w-4 h-4 group-hover:text-accent transition-colors" />
              </p>
            </div>
          </div>
        </div>

        {/* SIDEBAR RIGHT / ALERTS */}
        <div className="space-y-6 stagger-item">
          <div className="bg-surface border border-border rounded-2xl p-6">
            <h3 className="text-lg font-heading font-semibold text-textMain mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5 text-accent" /> Central de Ação
            </h3>
            <div className="space-y-4">
              {alerts.map(alert => (
                <div key={alert.id} className={cx("flex items-start gap-3 p-4 border rounded-xl transition-colors", alert.border, alert.bg)}>
                  <alert.icon className={cx("w-5 h-5 mt-0.5", alert.color)} />
                  <div>
                    <p className={cx("text-sm font-medium", alert.color)}>{alert.message}</p>
                    <button className={cx("text-xs font-mono mt-2 hover:underline opacity-80", alert.color)}>
                      Ver Detalhes &rarr;
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface border border-border rounded-2xl p-6">
            <h3 className="text-lg font-heading font-semibold text-textMain mb-4">Movimentação Semanal</h3>
            <div className="h-48 flex items-end justify-between gap-2 border-b border-border/50 pb-2">
              {/* Fake Chart Bars */}
              {[30, 45, 25, 60, 80, 50, 20].map((h, i) => (
                <div key={i} className="w-full relative group">
                  <div 
                    className="absolute bottom-0 w-full rounded-t bg-border group-hover:bg-accent/40 transition-colors"
                    style={{ height: `${h}%` }}
                  ></div>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs font-mono text-textMuted pt-2">
              <span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span><span>D</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
