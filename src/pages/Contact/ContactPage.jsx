import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Printer,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import TopHeader from '../../components/navigation/TopHeader';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || !form.message.trim()) {
      setError('Please complete your name, valid email, and message.');
      return;
    }
    setError('');
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="animate-fade-up">
      <TopHeader
        title="Contact Us"
        subtitle="Available 24/7 for your family"
        showBack
      />

      <div className="space-y-4 px-4 pt-4">
        {/* Quick Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <a
            href="tel:8003419010"
            className="flex items-center justify-center gap-2 rounded-2xl bg-brand-700 py-3.5 text-xs font-bold text-white shadow-sm transition hover:bg-brand-800"
          >
            <Phone className="h-4 w-4" />
            Call (800) 341-9010
          </a>
          <a
            href="mailto:Dorothy@GreenAppleHealthcare.org"
            className="flex items-center justify-center gap-2 rounded-2xl border border-brand-200 bg-brand-50 py-3.5 text-xs font-bold text-brand-800 transition hover:bg-brand-100"
          >
            <Mail className="h-4 w-4" />
            Email Us
          </a>
        </div>

        {/* Contact Details */}
        <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm space-y-3 text-xs">
          <div className="flex items-start gap-3">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
            <div>
              <p className="font-bold text-slate-900">Phone</p>
              <p className="text-slate-600">(800) 341-9010</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Printer className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
            <div>
              <p className="font-bold text-slate-900">Fax</p>
              <p className="text-slate-600">(888) 340-1938</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
            <div>
              <p className="font-bold text-slate-900">Email</p>
              <p className="break-all text-slate-600">
                Dorothy@GreenAppleHealthcare.org
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
            <div>
              <p className="font-bold text-slate-900">Address</p>
              <p className="text-slate-600">
                24 Greenway Plaza, Houston, Texas 77046, USA
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
            <div>
              <p className="font-bold text-slate-900">Availability</p>
              <p className="text-slate-600">24/7 Care Coordination</p>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <h3 className="text-sm font-extrabold text-slate-900">
            Send a Message (Demo)
          </h3>
          {sent ? (
            <div className="mt-3 rounded-2xl bg-brand-50 p-4 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-brand-700" />
              <p className="mt-2 text-xs font-bold text-brand-900">
                Demo message received!
              </p>
              <p className="mt-1 text-[11px] text-brand-800">
                No data was transmitted. For real inquiries, please call (800)
                341-9010.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-3 text-xs font-bold text-brand-700 underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-3 space-y-3">
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your Name"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Your Email"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="How can we help you?"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
              {error && <p className="text-[11px] text-red-600">{error}</p>}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 py-3 text-xs font-bold text-white shadow-sm hover:bg-brand-800"
              >
                <Send className="h-3.5 w-3.5" />
                Submit Message
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
