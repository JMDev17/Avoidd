import { useEffect, useRef } from 'react';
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
  Scissors,
  X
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

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && window.innerWidth >= 768) {
      gsap.fromTo(
        '.menu-item',
        { x: -10, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.05, duration: 0.4, ease: 'power2.out', delay: 0.2 }
      );
    }
  }, []);

  return (
    <>
      {/* Overlay Mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cx(
          "fixed left-0 top-0 h-screen w-64 bg-background border-r border-border flex flex-col z-50 transition-transform duration-300",
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
        ref={containerRef}
      >
        {/* Close Button Mobile */}
        <div className="flex items-center justify-between p-6 md:p-8 border-b border-border/50">
          <h1 className="text-2xl font-heading font-bold text-textMain tracking-tight">
            Charme<span className="text-accent">Chave</span>
          </h1>
          <button
            onClick={onClose}
            className="md:hidden p-2 text-textMuted hover:text-textMain transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 md:py-8 space-y-1.5 overflow-y-auto">
          {MENU_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => window.innerWidth < 768 && onClose()}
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
    </>
  );
}
