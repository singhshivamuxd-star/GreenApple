import { ArrowLeft, Bell, HeartPulse } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function TopHeader({
  title,
  subtitle,
  showBack = false,
  showBrand = true,
  rightAction = null,
}) {
  const navigate = useNavigate();
  const { unreadCount } = useApp();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/95 px-4 py-3 backdrop-blur-md">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          {showBack ? (
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-brand-50 hover:text-brand-700 active:scale-95"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          ) : showBrand ? (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-700 text-white shadow-sm">
              <HeartPulse className="h-5 w-5" />
            </div>
          ) : null}

          <div className="min-w-0">
            {title && (
              <h1 className="truncate text-base font-bold text-slate-900">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="truncate text-xs font-medium text-slate-500">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {rightAction}
          <button
            type="button"
            onClick={() => navigate('/notifications')}
            aria-label="Notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-brand-50 hover:text-brand-700 active:scale-95"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-600 ring-2 ring-white" />
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
