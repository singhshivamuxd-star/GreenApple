import {
  CalendarPlus,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Phone,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import TopHeader from '../../components/navigation/TopHeader';
import { SERVICES } from '../../data/services';

export default function ServiceDetailPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);

  const service = SERVICES.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <div>
        <TopHeader title="Service Not Found" showBack />
        <div className="p-6 text-center">
          <p className="text-sm text-slate-600">
            We could not find the requested healthcare service.
          </p>
          <button
            type="button"
            onClick={() => navigate('/explore')}
            className="mt-4 rounded-xl bg-brand-700 px-4 py-2 text-xs font-semibold text-white"
          >
            Back to Explore
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-up pb-24">
      <TopHeader title={service.name} subtitle={service.category} showBack />

      {/* Hero Image */}
      <div className="relative h-52 w-full overflow-hidden bg-brand-100">
        <img
          src={service.image}
          alt={service.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <span className="inline-block rounded-full bg-brand-600/90 px-3 py-0.5 text-[11px] font-semibold">
            {service.category}
          </span>
          <h2 className="mt-1.5 text-xl font-extrabold">{service.name}</h2>
        </div>
      </div>

      <div className="space-y-4 px-4 pt-4">
        {/* Highlighted Summary */}
        <section className="rounded-2xl border border-brand-200 bg-brand-50/70 p-4 shadow-xs">
          <p className="text-sm font-bold text-brand-900">
            {service.shortDescription}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {service.benefits.map((benefit) => (
              <span
                key={benefit}
                className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-800 shadow-2xs"
              >
                <CheckCircle2 className="h-3 w-3 shrink-0 text-brand-600" />
                {benefit}
              </span>
            ))}
          </div>
        </section>

        {/* Key Highlights: Who Needs & Included */}
        <section className="rounded-2xl border border-brand-100/80 bg-white p-4 shadow-sm space-y-3">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-brand-700">
              What’s Included
            </h3>
            <ul className="mt-2 space-y-1.5">
              {service.includes.slice(0, 3).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs font-medium text-slate-700"
                >
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-100 pt-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Ideal For
            </h3>
            <ul className="mt-2 space-y-1.5">
              {service.whoNeeds.slice(0, 3).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-slate-600"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How It Works (Compact) */}
        <section className="rounded-2xl border border-brand-100/80 bg-white p-4 shadow-sm">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            How It Works
          </h3>
          <div className="mt-2.5 space-y-2">
            {service.howItWorks.map((step, index) => (
              <div key={step} className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
                  {index + 1}
                </span>
                <p className="text-xs text-slate-700">{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <h3 className="text-sm font-extrabold text-slate-900">
            Frequently Asked Questions
          </h3>
          <div className="mt-3 divide-y divide-slate-100">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-2.5 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-2 text-left text-xs font-bold text-slate-800"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 shrink-0 text-brand-700" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact Support CTA */}
        <section className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <div>
            <p className="text-xs font-bold text-slate-900">
              Have questions about this service?
            </p>
            <p className="text-[11px] text-slate-500">
              Our care team is available 24/7.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-brand-200 bg-brand-50 px-3 py-2 text-xs font-bold text-brand-800 transition hover:bg-brand-100"
          >
            <Phone className="h-3.5 w-3.5" />
            Contact
          </button>
        </section>
      </div>

      {/* Fixed Bottom Booking CTA */}
      <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-[430px] -translate-x-1/2 border-t border-slate-100 bg-white/95 px-4 py-3 backdrop-blur-md">
        <button
          type="button"
          onClick={() => navigate(`/book?service=${service.id}`)}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-700 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-700/20 transition hover:bg-brand-800 active:scale-[0.99]"
        >
          <CalendarPlus className="h-4 w-4" />
          Request This Service
        </button>
      </div>
    </div>
  );
}
