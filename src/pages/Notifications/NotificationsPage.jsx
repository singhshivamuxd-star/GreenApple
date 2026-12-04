import { BellOff, CheckCheck, Trash2 } from 'lucide-react';
import TopHeader from '../../components/navigation/TopHeader';
import { useApp } from '../../context/AppContext';

export default function NotificationsPage() {
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  } = useApp();

  return (
    <div className="animate-fade-up">
      <TopHeader
        title="Notifications"
        subtitle={`${unreadCount} unread`}
        showBack
        rightAction={
          unreadCount > 0 ? (
            <button
              type="button"
              onClick={markAllAsRead}
              className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1.5 text-[11px] font-bold text-brand-800 hover:bg-brand-100"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              Mark all read
            </button>
          ) : null
        }
      />

      <div className="space-y-2.5 px-4 pt-4">
        {notifications.length > 0 ? (
          notifications.map((item) => (
            <div
              key={item.id}
              onClick={() => !item.read && markAsRead(item.id)}
              className={`rounded-2xl border p-4 transition ${
                item.read
                  ? 'border-slate-100 bg-white'
                  : 'border-brand-200 bg-brand-50/50 shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  {!item.read && (
                    <span className="h-2 w-2 shrink-0 rounded-full bg-brand-600" />
                  )}
                  <h3 className="text-xs font-bold text-slate-900">
                    {item.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteNotification(item.id);
                  }}
                  aria-label="Delete notification"
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {item.message}
              </p>
              <p className="mt-2 text-[10px] font-medium text-slate-400">
                {item.time}
              </p>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-white px-6 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <BellOff className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-sm font-bold text-slate-900">
              You are all caught up
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Sample notifications will appear here when you submit or update a
              request.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
