import React, { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import gsap from 'gsap';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Settings, 
  Activity, 
  CreditCard,
  Package,
  Scissors
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cx(...args: (string | undefined | null | false)[]) {
  return twMerge(clsx(args));
}

const MENU_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Calendar, label: 'Agenda', path: '/agenda' },
  { icon: Users, label: 'Clientes', path: '/clientes' },
  { icon: Activity, label: 'Operações', path: '/operacoes' },
  { icon: CreditCard, label: 'Financeiro', path: '/financeiro' },
  { icon: Package, label: 'Estoque', path: '/estoque' },
  { icon: Scissors, label: 'Barbeiros', path: '/barbeiros' },
  { icon: Settings, label: 'Configurações', path: '/configuracoes' },
];

export function Sidebar() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Subtle entry animation for menu items
    if (containerRef.current) {
      gsap.fromTo(
        '.menu-item',
        { x: -10, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.05, duration: 0.4, ease: 'power2.out', delay: 0.2 }
      );
    }
  }, []);

  return (
    <aside 
      className="fixed left-0 top-0 h-screen w-64 bg-background border-r border-border flex flex-col z-40"
      ref={containerRef}
    >
      <div className="p-8 flex items-center justify-center border-b border-border/50">
        <h1 className="text-2xl font-heading font-bold text-textMain tracking-tight">
          Charme<span className="text-accent">Chave</span>
        </h1>
      </div>

      <nav className="flex-1 px-4 py-8 space-y-1.5 overflow-y-auto">
        {MENU_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cx(
              "menu-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group",
              isActive 
                ? "bg-surface text-accent" 
                : "text-textMuted hover:bg-surface/50 hover:text-textMain"
            )}
          >
            {({ isActive }) => (
              <>
                <item.icon className={cx(
                  "w-5 h-5 transition-transform duration-300",
                  isActive ? "scale-110" : "group-hover:scale-110"
                )} />
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border/50">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface/50 border border-border/50 cursor-pointer hover:bg-surface transition-colors">
          <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex flex-shrink-0 items-center justify-center text-accent font-heading font-bold">
            VB
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-textMain truncate">Vitor Barbeiro</p>
            <p className="text-xs text-textMuted font-mono truncate">Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
