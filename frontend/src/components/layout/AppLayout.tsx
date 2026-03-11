import React, { useEffect, useRef } from 'react';
import { Outlet } from 'react-router-dom';
import gsap from 'gsap';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function AppLayout() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Global magnetic button effect
    const buttons = document.querySelectorAll('.magnetic-button');
    
    // eslint-disable-next-line
    const handleMouseMove = (e: MouseEvent) => {
      const btn = e.currentTarget as HTMLElement;
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      gsap.to(btn, {
        duration: 0.3,
        x: x * 0.2, // Reduzido para ficar mais sutil e premium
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
    <div className="min-h-screen bg-background text-textMain font-sans flex" ref={containerRef}>
      <div className="noise-overlay"></div>
      
      <Sidebar />
      
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-1 px-8 py-8 md:px-12 md:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
