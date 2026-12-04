import { Wifi, Battery } from 'lucide-react';
import BottomNav from '../navigation/BottomNav';

export default function AppShell({ children, hideBottomNav = false }) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-200 via-slate-100 to-brand-50/60 sm:flex sm:items-center sm:justify-center sm:p-6">
      {/* Mobile Device Frame on Desktop, Full-Screen on Mobile */}
      <div className="relative flex min-h-screen w-full flex-col bg-[#f3f8ef] sm:h-[844px] sm:min-h-0 sm:max-h-[92vh] sm:w-[400px] sm:overflow-hidden sm:rounded-[48px] sm:border-[10px] sm:border-slate-900 sm:shadow-[0_25px_70px_-15px_rgba(15,23,42,0.35)]">
        {/* Desktop-only iOS Status Bar & Dynamic Island */}
        <div className="hidden sm:flex shrink-0 items-center justify-between bg-white px-7 pb-2 pt-3 text-[11px] font-bold text-slate-900 select-none">
          <span>9:47</span>
          <div className="h-6 w-24 rounded-full bg-slate-900" />
          <div className="flex items-center gap-1.5">
            <Wifi className="h-3.5 w-3.5" />
            <Battery className="h-4 w-4" />
          </div>
        </div>

        {/* Scrollable App Content */}
        <main
          className={`no-scrollbar flex-1 overflow-y-auto ${
            hideBottomNav ? 'pb-6' : 'pb-24 sm:pb-4'
          }`}
        >
          {children}
        </main>

        {/* Bottom Navigation */}
        {!hideBottomNav && <BottomNav />}

        {/* Desktop-only Home Indicator */}
        <div className="hidden sm:flex shrink-0 justify-center bg-white pb-2 pt-1">
          <div className="h-1 w-28 rounded-full bg-slate-300" />
        </div>
      </div>
    </div>
  );
}
