import {
  ChevronRight,
  Edit3,
  FileText,
  Info,
  PhoneCall,
  Save,
  Shield,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopHeader from '../../components/navigation/TopHeader';
import { useApp } from '../../context/AppContext';

export default function ProfilePage() {
  const { profile, updateProfile, bookings, unreadCount } = useApp();
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);
  const [legalModal, setLegalModal] = useState(null);
  const [savedToast, setSavedToast] = useState(false);

  const triggerToast = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const handleSave = () => {
    updateProfile(draft);
    setEditing(false);
    triggerToast();
  };

  const togglePref = (key) => {
    const updated = {
      ...profile.notifications,
      [key]: !profile.notifications[key],
    };
    updateProfile({ notifications: updated });
    setDraft((prev) => ({ ...prev, notifications: updated }));
    triggerToast();
  };

  return (
    <div className="animate-fade-up">
      <TopHeader
        title="Profile"
        subtitle="Patient & Care Preferences (Demo)"
        rightAction={
          !editing ? (
            <button
              type="button"
              onClick={() => {
                setDraft(profile);
                setEditing(true);
              }}
              className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-800"
            >
              <Edit3 className="h-3.5 w-3.5" />
              Edit
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-1 rounded-full bg-brand-700 px-3 py-1.5 text-xs font-bold text-white"
              >
                <Save className="h-3.5 w-3.5" />
                Save
              </button>
            </div>
          )
        }
      />

      <div className="space-y-4 px-4 pt-4">
        {savedToast && (
          <div className="animate-fade-up rounded-2xl bg-brand-700 px-4 py-2.5 text-center text-xs font-bold text-white shadow-sm">
            ✓ Preferences saved (Demo)
          </div>
        )}

        {/* Avatar & Summary */}
        <section className="flex items-center gap-3.5 rounded-3xl border border-brand-100/80 bg-white p-4 shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&q=80"
            alt={profile.fullName}
            className="h-14 w-14 shrink-0 rounded-2xl object-cover ring-2 ring-brand-200"
          />
          <div className="min-w-0">
            <h2 className="truncate text-base font-extrabold text-slate-900">
              {profile.fullName}
            </h2>
            <p className="truncate text-xs text-slate-500">{profile.email}</p>
            <p className="text-xs font-medium text-brand-700">
              {profile.phone}
            </p>
          </div>
        </section>

        {/* Interactive Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => navigate('/bookings')}
            className="rounded-2xl border border-brand-100/80 bg-white p-3.5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98]"
          >
            <p className="text-lg font-extrabold text-brand-700">
              {bookings.length}
            </p>
            <p className="text-[11px] font-semibold text-slate-500">
              Care Requests →
            </p>
          </button>
          <button
            type="button"
            onClick={() => navigate('/notifications')}
            className="rounded-2xl border border-brand-100/80 bg-white p-3.5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98]"
          >
            <p className="text-lg font-extrabold text-brand-700">
              {unreadCount}
            </p>
            <p className="text-[11px] font-semibold text-slate-500">
              Unread Alerts →
            </p>
          </button>
        </div>

        {/* Personal Information */}
        <section className="rounded-2xl border border-brand-100/80 bg-white p-4 shadow-sm space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Personal Information
          </h3>
          {editing ? (
            <div className="space-y-2.5 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-slate-600">
                  Full Name
                </label>
                <input
                  type="text"
                  value={draft.fullName}
                  onChange={(e) =>
                    setDraft({ ...draft, fullName: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-600">
                  Email
                </label>
                <input
                  type="email"
                  value={draft.email}
                  onChange={(e) =>
                    setDraft({ ...draft, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-600">
                  Phone
                </label>
                <input
                  type="tel"
                  value={draft.phone}
                  onChange={(e) =>
                    setDraft({ ...draft, phone: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-600">
                  Street Address
                </label>
                <input
                  type="text"
                  value={draft.address}
                  onChange={(e) =>
                    setDraft({ ...draft, address: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-brand-500"
                />
              </div>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 text-xs">
              <div className="flex justify-between py-2 first:pt-0">
                <span className="text-slate-500">Gender</span>
                <span className="font-semibold text-slate-900">
                  {profile.gender}
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-500">Date of Birth</span>
                <span className="font-semibold text-slate-900">
                  {profile.dateOfBirth}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-2 last:pb-0">
                <span className="shrink-0 text-slate-500">Address</span>
                <span className="text-right font-semibold text-slate-900">
                  {profile.address}, {profile.city}, {profile.state}{' '}
                  {profile.zip}
                </span>
              </div>
            </div>
          )}
        </section>

        {/* Emergency Contact */}
        <section className="rounded-2xl border border-brand-100/80 bg-white p-4 shadow-sm space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Emergency Contact
          </h3>
          {editing ? (
            <div className="space-y-2.5 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-slate-600">
                  Contact Name
                </label>
                <input
                  type="text"
                  value={draft.emergencyName}
                  onChange={(e) =>
                    setDraft({ ...draft, emergencyName: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-brand-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-600">
                    Relationship
                  </label>
                  <input
                    type="text"
                    value={draft.emergencyRelation}
                    onChange={(e) =>
                      setDraft({ ...draft, emergencyRelation: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-brand-500"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-600">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={draft.emergencyPhone}
                    onChange={(e) =>
                      setDraft({ ...draft, emergencyPhone: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-brand-500"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-slate-900">
                  {profile.emergencyName}
                </p>
                <p className="text-xs text-slate-500">
                  {profile.emergencyRelation} • {profile.emergencyPhone}
                </p>
              </div>
              <a
                href={`tel:${profile.emergencyPhone.replace(/\D/g, '')}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-50 px-3 py-2 text-xs font-bold text-brand-800 transition hover:bg-brand-100"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                Call
              </a>
            </div>
          )}
        </section>

        {/* Notification Preferences */}
        <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Notification Preferences
          </h3>
          {[
            { key: 'appointmentReminders', label: 'Appointment Reminders' },
            { key: 'careTeamUpdates', label: 'Care Team Updates' },
            { key: 'healthTips', label: 'General Wellness Tips' },
          ].map(({ key, label }) => (
            <div key={key} className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">
                {label}
              </span>
              <button
                type="button"
                onClick={() => togglePref(key)}
                className={`h-6 w-11 rounded-full p-0.5 transition ${
                  profile.notifications[key] ? 'bg-brand-600' : 'bg-slate-200'
                }`}
              >
                <div
                  className={`h-5 w-5 rounded-full bg-white shadow-sm transition ${
                    profile.notifications[key] ? 'translate-x-5' : ''
                  }`}
                />
              </button>
            </div>
          ))}
        </section>

        {/* Quick Links */}
        <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm divide-y divide-slate-100">
          <button
            type="button"
            onClick={() => navigate('/about')}
            className="flex w-full items-center justify-between px-4 py-3.5 text-left text-xs font-bold text-slate-800 hover:bg-slate-50"
          >
            <span className="flex items-center gap-2.5">
              <Info className="h-4 w-4 text-brand-700" />
              About GreenApple Healthcare
            </span>
            <ChevronRight className="h-4 w-4 text-slate-400" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="flex w-full items-center justify-between px-4 py-3.5 text-left text-xs font-bold text-slate-800 hover:bg-slate-50"
          >
            <span className="flex items-center gap-2.5">
              <PhoneCall className="h-4 w-4 text-brand-700" />
              Contact Support (24/7)
            </span>
            <ChevronRight className="h-4 w-4 text-slate-400" />
          </button>
          <button
            type="button"
            onClick={() => setLegalModal('privacy')}
            className="flex w-full items-center justify-between px-4 py-3.5 text-left text-xs font-bold text-slate-800 hover:bg-slate-50"
          >
            <span className="flex items-center gap-2.5">
              <Shield className="h-4 w-4 text-brand-700" />
              Privacy Policy
            </span>
            <ChevronRight className="h-4 w-4 text-slate-400" />
          </button>
          <button
            type="button"
            onClick={() => setLegalModal('terms')}
            className="flex w-full items-center justify-between px-4 py-3.5 text-left text-xs font-bold text-slate-800 hover:bg-slate-50"
          >
            <span className="flex items-center gap-2.5">
              <FileText className="h-4 w-4 text-brand-700" />
              Terms and Conditions
            </span>
            <ChevronRight className="h-4 w-4 text-slate-400" />
          </button>
        </section>
      </div>

      {/* Legal Modal */}
      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 backdrop-blur-xs">
          <div className="w-full max-w-[380px] rounded-3xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900">
                {legalModal === 'privacy'
                  ? 'Privacy Policy'
                  : 'Terms and Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-full bg-slate-100 p-1 text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              {legalModal === 'privacy'
                ? 'This GreenApple Healthcare web application is a frontend demonstration. No personal or medical data is transmitted to external servers or stored in a backend database.'
                : 'This application provides a mobile-first demonstration of GreenApple Healthcare services. Service requests submitted here are for demonstration purposes only.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
