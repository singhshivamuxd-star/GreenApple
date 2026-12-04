import { CalendarCheck, Compass, Home, Sparkles, User } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';

const LEFT_ITEMS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/explore', label: 'Explore', icon: Compass },
];

const RIGHT_ITEMS = [
  { to: '/bookings', label: 'Bookings', icon: CalendarCheck },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function BottomNav() {
  const navigate = useNavigate();

  const renderItem = ({ to, label, icon: Icon }) => (
    <NavLink
      key={to}
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `flex flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[10px] font-semibold transition-all duration-200 ${
          isActive
            ? 'text-brand-700'
            : 'text-slate-400 hover:text-slate-700'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <div
            className={`flex h-7 w-7 items-center justify-center rounded-xl transition ${
              isActive ? 'bg-brand-100 text-brand-700' : ''
            }`}
          >
            <Icon
              className={`h-4.5 w-4.5 ${
                isActive ? 'stroke-[2.4]' : 'stroke-[1.9]'
              }`}
            />
          </div>
          <span>{label}</span>
        </>
      )}
    </NavLink>
  );

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 left-0 right-0 z-30 shrink-0 border-t border-brand-100/80 bg-white/95 px-2 pb-[max(0.45rem,env(safe-area-inset-bottom))] pt-1 backdrop-blur-md sm:sticky sm:left-auto sm:right-auto"
    >
      <div className="grid grid-cols-5 items-center gap-1">
        {LEFT_ITEMS.map(renderItem)}

        {/* Center Elevated AI Care Assistant Button */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => navigate('/book')}
            aria-label="AI Care Assistant"
            className="relative -mt-6 flex h-13 w-13 items-center justify-center rounded-full bg-gradient-to-tr from-brand-700 via-brand-500 to-lime-400 text-white shadow-lg shadow-brand-600/40 ring-4 ring-white transition hover:scale-105 active:scale-95"
          >
            <span className="absolute inset-1 rounded-full border border-white/30 animate-pulse" />
            <Sparkles className="h-6 w-6 stroke-[2.2]" />
          </button>
        </div>

        {RIGHT_ITEMS.map(renderItem)}
      </div>
    </nav>
  );
}
