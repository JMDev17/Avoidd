import { useEffect, useRef, useState } from 'react';
import { Outlet } from 'react-router-dom';
import gsap from 'gsap';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function AppLayout() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const buttons = document.querySelectorAll('.magnetic-button');

    const handleMouseMove = (e: MouseEvent) => {
      const btn = e.currentTarget as HTMLElement;
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(btn, {
        duration: 0.3,
        x: x * 0.2,
        y: y * 0.2,
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = (e: MouseEvent) => {
      const btn = e.currentTarget as HTMLElement;
      gsap.to(btn, {
        duration: 0.5,
        x: 0,
        y: 0,
        ease: 'elastic.out(1, 0.3)',
      });
    };

    buttons.forEach(btn => {
      btn.addEventListener('mousemove', handleMouseMove as any);
      btn.addEventListener('mouseleave', handleMouseLeave as any);
    });

    return () => {
      buttons.forEach(btn => {
        btn.removeEventListener('mousemove', handleMouseMove as any);
        btn.removeEventListener('mouseleave', handleMouseLeave as any);
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-textMain font-sans w-full" ref={containerRef}>
      <div className="noise-overlay"></div>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="w-full md:ml-64 min-h-screen flex flex-col">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="flex-1 w-full px-4 py-6 md:px-8 md:py-8 lg:px-12 lg:py-10 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
