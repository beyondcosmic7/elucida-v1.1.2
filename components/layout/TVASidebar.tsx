"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, GitBranch, Globe, Users, AlertTriangle, Layers, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useAppStore } from '@/store/useAppStore';
import { motion, AnimatePresence } from 'motion/react';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'COMMAND CENTER' },
  { path: '/timeline', icon: GitBranch, label: 'SACRED TIMELINE' },
  { path: '/multiverse', icon: Globe, label: 'MULTIVERSE MAP' },
  { path: '/characters', icon: Users, label: 'VARIANT DATABASE' },
  { path: '/events', icon: AlertTriangle, label: 'NEXUS EVENTS' },
  { path: '/universes', icon: Layers, label: 'UNIVERSE FILES' },
];

export function TVASidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useAppStore();

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? 64 : 240 }}
      className="h-screen flex flex-col border-r border-tva-orange/30 bg-tva-dark/95 backdrop-blur-sm z-40 shrink-0 overflow-hidden"
    >
      <div className="h-16 flex items-center justify-between px-4 border-b border-tva-orange/30 shrink-0">
        <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap">
          <div className="w-8 h-8 rounded-full border-2 border-tva-amber flex items-center justify-center text-tva-amber font-bold text-xs shrink-0">
            TVA
          </div>
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-sans font-bold tracking-[0.15em] text-tva-amber text-sm"
              >
                TIME VARIANCE<br/>AUTHORITY
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      <nav className="flex-1 py-6 flex flex-col gap-2 overflow-y-auto overflow-x-hidden">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.path);
          return (
            <Link
              key={item.path}
              href={item.path}
              className={cn(
                "flex items-center gap-4 px-4 py-3 mx-2 rounded transition-all duration-200 group relative",
                isActive ? "bg-tva-orange/10 text-tva-amber" : "text-tva-text-dim hover:text-tva-amber hover:bg-tva-orange/5"
              )}
              title={sidebarCollapsed ? item.label : undefined}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-tva-amber rounded-r"
                />
              )}
              <item.icon className={cn("w-5 h-5 shrink-0 transition-colors", isActive ? "text-tva-amber" : "text-tva-text-dim group-hover:text-tva-amber")} />
              <AnimatePresence>
                {!sidebarCollapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="font-sans text-xs font-bold tracking-[0.15em] whitespace-nowrap overflow-hidden"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-tva-orange/30 shrink-0">
        <button
          onClick={toggleSidebar}
          className="w-full flex items-center justify-center p-2 text-tva-text-dim hover:text-tva-amber transition-colors"
        >
          {sidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 text-[10px] font-mono text-tva-text-dim text-center tracking-widest overflow-hidden whitespace-nowrap"
            >
              AUTHORIZED ACCESS<br/>LEVEL 7
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  );
}
