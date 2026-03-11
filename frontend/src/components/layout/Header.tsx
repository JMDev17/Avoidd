import { Bell, Search, Menu } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="h-16 md:h-20 bg-background/80 backdrop-blur-md border-b border-border flex items-center justify-between px-4 md:px-8 sticky top-0 z-30">

      {/* Mobile Menu Button */}
      <button
        onClick={onMenuClick}
        className="md:hidden p-2 text-textMuted hover:text-textMain transition-colors"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Logo Mobile */}
      <h1 className="text-lg font-heading font-bold text-textMain md:hidden">
        Charme<span className="text-accent">Chave</span>
      </h1>

      <div className="hidden md:flex items-center gap-4 flex-1">
        <div className="relative group w-full max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-textMuted transition-colors group-focus-within:text-accent" />
          <input
            type="text"
            placeholder="Pesquisar cliente, agendamento..."
            className="w-full bg-surface border border-border rounded-xl py-2 pl-10 pr-4 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/20 transition-all text-textMain placeholder-textMuted font-sans"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        <div className="hidden lg:flex flex-col items-end">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-mono font-medium text-textMain uppercase tracking-wider">Sistema Operacional</span>
          </div>
          <span className="text-[10px] text-textMuted font-mono">Último sync: agora</span>
        </div>

        <button className="relative p-2 text-textMuted hover:text-textMain transition-colors rounded-lg hover:bg-surface">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full border-2 border-background"></span>
        </button>
      </div>
    </header>
  );
}
