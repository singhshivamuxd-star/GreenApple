import {
  AlertTriangle,
  Calendar,
  CalendarX2,
  Clock,
  Edit3,
  Eye,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopHeader from '../../components/navigation/TopHeader';
import { useApp } from '../../context/AppContext';

const TABS = ['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'];

const STATUS_STYLES = {
  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
  Confirmed: 'bg-brand-50 text-brand-700 border-brand-200',
  Completed: 'bg-slate-100 text-slate-700 border-slate-200',
  Cancelled: 'bg-red-50 text-red-700 border-red-200',
};

export default function MyBookingsPage() {
  const { bookings, cancelBooking, updateBooking } = useApp();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('All');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [confirmCancelId, setConfirmCancelId] = useState(null);
  const [editingBooking, setEditingBooking] = useState(null);
  const [editDate, setEditDate] = useState('');
  const [editNotes, setEditNotes] = useState('');

  const filtered =
    activeTab === 'All'
      ? bookings
      : bookings.filter((b) => b.status === activeTab);

  const openEdit = (booking) => {
    setEditingBooking(booking);
    setEditDate(booking.date);
    setEditNotes(booking.careRequirements);
  };

  const saveEdit = () => {
    if (!editingBooking) return;
    updateBooking(editingBooking.id, {
      date: editDate,
      careRequirements: editNotes,
    });
    setEditingBooking(null);
    setSelectedBooking(null);
  };

  return (
    <div className="animate-fade-up">
      <TopHeader
        title="My Bookings"
        subtitle="Manage your demo service requests"
        rightAction={
          <button
            type="button"
            onClick={() => navigate('/book')}
            className="rounded-full bg-brand-600 px-3 py-1.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-brand-700 active:scale-95"
          >
            + New
          </button>
        }
      />

      {/* Tabs with Live Counts */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-brand-100/80 bg-white px-4 py-3">
        {TABS.map((tab) => {
          const active = activeTab === tab;
          const count =
            tab === 'All'
              ? bookings.length
              : bookings.filter((b) => b.status === tab).length;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition active:scale-95 ${
                active
                  ? 'bg-brand-700 text-white shadow-sm'
                  : 'bg-brand-50 text-slate-600 hover:bg-brand-100'
              }`}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      <div className="space-y-3 px-4 pt-4">
        {filtered.length > 0 ? (
          filtered.map((booking, idx) => (
            <div
              key={booking.id}
              style={{ animationDelay: `${idx * 60}ms` }}
              className="animate-fade-up rounded-2xl border border-brand-100/80 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold text-slate-400">
                    {booking.id}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">
                    {booking.serviceName}
                  </h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                    STATUS_STYLES[booking.status] || STATUS_STYLES.Pending
                  }`}
                >
                  {booking.status === 'Pending' && (
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping" />
                  )}
                  {booking.status}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-brand-700" />
                  {booking.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-brand-700" />
                  {booking.timeSlot}
                </span>
              </div>

              <div className="mt-3.5 flex items-center gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => setSelectedBooking(booking)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-50 py-2 text-xs font-bold text-brand-800 transition hover:bg-brand-100"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View Details
                </button>
                {booking.status === 'Pending' && (
                  <>
                    <button
                      type="button"
                      onClick={() => openEdit(booking)}
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmCancelId(booking.id)}
                      className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                    >
                      Cancel
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-white px-6 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <CalendarX2 className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-sm font-bold text-slate-900">
              No {activeTab !== 'All' ? activeTab.toLowerCase() : ''} bookings
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Explore our healthcare services to submit a demo care request.
            </p>
            <button
              type="button"
              onClick={() => navigate('/explore')}
              className="mt-4 rounded-xl bg-brand-700 px-4 py-2 text-xs font-semibold text-white"
            >
              Explore Services
            </button>
          </div>
        )}
      </div>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-xs sm:items-center">
          <div className="w-full max-w-[430px] rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <p className="text-[11px] font-semibold text-slate-400">
                  {selectedBooking.id}
                </p>
                <h3 className="text-base font-extrabold text-slate-900">
                  {selectedBooking.serviceName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                className="rounded-full bg-slate-100 p-1.5 text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5 text-xs text-slate-600">
              <p>
                <strong className="text-slate-900">Patient:</strong>{' '}
                {selectedBooking.patientName} ({selectedBooking.age} yrs,{' '}
                {selectedBooking.gender})
              </p>
              <p>
                <strong className="text-slate-900">Schedule:</strong>{' '}
                {selectedBooking.date} • {selectedBooking.timeSlot}
              </p>
              <p>
                <strong className="text-slate-900">Address:</strong>{' '}
                {selectedBooking.address}, {selectedBooking.city},{' '}
                {selectedBooking.state} {selectedBooking.zip}
              </p>
              <p>
                <strong className="text-slate-900">Care Requirements:</strong>{' '}
                {selectedBooking.careRequirements}
              </p>
              <p>
                <strong className="text-slate-900">Status:</strong>{' '}
                {selectedBooking.status} (Demo Request)
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Dialog */}
      {confirmCancelId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 backdrop-blur-xs">
          <div className="w-full max-w-[360px] rounded-3xl bg-white p-5 shadow-2xl">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-base font-extrabold text-slate-900">
              Cancel Service Request?
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Are you sure you want to cancel demo request{' '}
              <strong>{confirmCancelId}</strong>?
            </p>
            <div className="mt-5 flex gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmCancelId(null)}
                className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700"
              >
                Keep Request
              </button>
              <button
                type="button"
                onClick={() => {
                  cancelBooking(confirmCancelId);
                  setConfirmCancelId(null);
                }}
                className="flex-1 rounded-xl bg-red-600 py-2.5 text-xs font-bold text-white"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Pending Request Modal */}
      {editingBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 backdrop-blur-xs">
          <div className="w-full max-w-[380px] rounded-3xl bg-white p-5 shadow-2xl">
            <h3 className="text-base font-extrabold text-slate-900">
              Edit Pending Request
            </h3>
            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Preferred Date
                </label>
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Care Requirements
                </label>
                <textarea
                  rows={3}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div className="mt-5 flex gap-2.5">
              <button
                type="button"
                onClick={() => setEditingBooking(null)}
                className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveEdit}
                className="flex-1 rounded-xl bg-brand-700 py-2.5 text-xs font-bold text-white"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
