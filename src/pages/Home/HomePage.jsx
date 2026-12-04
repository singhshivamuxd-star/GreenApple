import {
  ArrowRight,
  Award,
  CheckCircle2,
  Heart,
  HeartHandshake,
  Home as HomeIcon,
  Phone,
  Search,
  Sparkles,
  Star,
  UserCheck,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ServiceCard from '../../components/cards/ServiceCard';
import TopHeader from '../../components/navigation/TopHeader';
import { SERVICES } from '../../data/services';
import { TESTIMONIALS } from '../../data/testimonials';

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Choose a Service',
    desc: 'Browse our 8 specialized in-home healthcare services.',
  },
  {
    step: '02',
    title: 'Request a Consultation',
    desc: 'Share your care needs and preferred schedule in minutes.',
  },
  {
    step: '03',
    title: 'Get a Personalized Care Plan',
    desc: 'Our team coordinates a tailored plan around your routine.',
  },
  {
    step: '04',
    title: 'Receive Care at Home',
    desc: 'Qualified professionals deliver compassionate care at home.',
  },
];

const WHY_CHOOSE = [
  {
    icon: Award,
    title: 'Qualified Professionals',
    desc: 'Licensed nurses, therapists, and trained aides.',
  },
  {
    icon: UserCheck,
    title: 'Personalized Care',
    desc: 'Care plans tailored to each individual’s needs.',
  },
  {
    icon: HomeIcon,
    title: 'Home Comfort Care',
    desc: 'Supportive care in familiar home surroundings.',
  },
  {
    icon: HeartHandshake,
    title: 'Compassionate Support',
    desc: 'Warm, respectful service for patients and families.',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDay, setSelectedDay] = useState('16');
  const [liked, setLiked] = useState(false);

  const weekDays = [
    { label: 'M', date: '12' },
    { label: 'T', date: '13' },
    { label: 'W', date: '14' },
    { label: 'T', date: '15' },
    { label: 'F', date: '16' },
    { label: 'S', date: '17' },
    { label: 'S', date: '18' },
  ];

  const popularServices = SERVICES.filter((s) => s.popular);
  const filteredServices = searchQuery.trim()
    ? SERVICES.filter(
        (s) =>
          s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="animate-fade-up">
      <TopHeader
        title="Hello, Welcome to GreenApple"
        subtitle="Quality healthcare, delivered to your home."
      />

      <div className="space-y-6 px-4 pt-4">
        {/* Featured Care Specialist Card */}
        <section
          onClick={() => navigate('/book?service=nursing-services')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              navigate('/book?service=nursing-services');
            }
          }}
          className="cursor-pointer overflow-hidden rounded-3xl bg-gradient-to-br from-[#4a850e] via-[#5c9c15] to-[#74b425] p-4 text-white shadow-lg shadow-brand-800/20 transition hover:shadow-xl active:scale-[0.99]"
        >
          <div className="flex items-center gap-3.5">
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&q=80"
              alt="Dorothy Ewusie, RN"
              className="h-22 w-20 shrink-0 rounded-2xl object-cover ring-2 ring-white/25"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-xs">
                    Skilled Nursing
                  </span>
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-xs">
                    24/7 Care
                  </span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLiked((prev) => !prev);
                  }}
                  aria-label="Save specialist"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30"
                >
                  <Heart
                    className={`h-3.5 w-3.5 ${
                      liked ? 'fill-white text-white' : 'text-white'
                    }`}
                  />
                </button>
              </div>

              <h2 className="mt-2 truncate text-lg font-extrabold leading-tight">
                Dorothy Ewusie, RN
              </h2>
              <div className="mt-1 flex items-center gap-1 text-xs font-bold">
                <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                <span>4.9</span>
                <span className="ml-1 text-[11px] font-medium text-brand-100">
                  • 17 yrs exp
                </span>
              </div>
            </div>
          </div>

          {/* Interactive 7-Day Availability Strip */}
          <div className="mt-4 grid grid-cols-7 gap-1.5 rounded-2xl bg-white/15 p-1.5 backdrop-blur-xs">
            {weekDays.map((d) => {
              const active = selectedDay === d.date;
              return (
                <button
                  key={d.date}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedDay(d.date);
                  }}
                  className={`flex flex-col items-center justify-center rounded-full py-1.5 text-[11px] font-bold transition ${
                    active
                      ? 'bg-white text-brand-700 shadow-sm'
                      : 'text-white/85 hover:bg-white/15'
                  }`}
                >
                  <span className="text-[10px] opacity-80">{d.label}</span>
                  <span>{d.date}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Search */}
        <section>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search healthcare services..."
              aria-label="Search healthcare services"
              className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-10 text-sm text-slate-800 placeholder-slate-400 shadow-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {searchQuery.trim() && (
            <div className="mt-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">
                  Matching Services ({filteredServices.length})
                </span>
                <button
                  type="button"
                  onClick={() => navigate('/explore')}
                  className="text-xs font-semibold text-brand-700 hover:underline"
                >
                  Open Explore
                </button>
              </div>
              {filteredServices.length > 0 ? (
                <div className="space-y-2">
                  {filteredServices.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => navigate(`/services/${service.id}`)}
                      className="flex w-full items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5 text-left transition hover:bg-brand-50"
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-900">
                          {service.name}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {service.category}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-brand-700" />
                    </button>
                  ))}
                </div>
              ) : (
                <p className="py-2 text-center text-xs text-slate-500">
                  No services matched "{searchQuery}".
                </p>
              )}
            </div>
          )}
        </section>

        {/* Popular Services */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-extrabold text-slate-900">
              Popular Services
            </h2>
            <button
              type="button"
              onClick={() => navigate('/explore')}
              className="text-xs font-semibold text-brand-700 hover:underline"
            >
              See All
            </button>
          </div>
          <div className="no-scrollbar -mx-4 flex gap-3.5 overflow-x-auto px-4 pb-1">
            {popularServices.map((service) => (
              <ServiceCard key={service.id} service={service} compact />
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm">
          <h2 className="text-base font-extrabold text-slate-900">
            How It Works
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Simple steps to start receiving care at home.
          </p>
          <div className="mt-4 space-y-3">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-xs font-extrabold text-brand-800">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-xs font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose GreenApple? */}
        <section>
          <h2 className="mb-3 text-base font-extrabold text-slate-900">
            Why Choose GreenApple?
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {WHY_CHOOSE.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-100 bg-white p-3.5 shadow-sm"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-2.5 text-xs font-bold text-slate-900">
                  {title}
                </h3>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section>
          <h2 className="mb-3 text-base font-extrabold text-slate-900">
            What Families Say
          </h2>
          <div className="no-scrollbar -mx-4 flex gap-3.5 overflow-x-auto px-4 pb-1">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="flex w-[265px] shrink-0 flex-col justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                    "{item.quote}"
                  </p>
                </div>
                <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-2.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-600" />
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      {item.name}
                    </p>
                    <p className="text-[10px] text-slate-400">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section className="rounded-3xl bg-gradient-to-br from-brand-700 to-brand-900 p-5 text-white shadow-md">
          <h2 className="text-lg font-extrabold leading-snug">
            Your Loved Ones Deserve the Best Care.
          </h2>
          <p className="mt-1.5 text-xs text-brand-100">
            Speak with our care coordination team 24/7 or send us a message
            anytime.
          </p>
          <div className="mt-4 flex gap-2.5">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="flex-1 rounded-xl bg-white px-3 py-2.5 text-xs font-bold text-brand-800 shadow-sm transition hover:bg-brand-50 active:scale-[0.98]"
            >
              Contact Us
            </button>
            <a
              href="tel:8003419010"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/30 bg-white/10 px-3 py-2.5 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white/20 active:scale-[0.98]"
            >
              <Phone className="h-3.5 w-3.5" />
              Call GreenApple
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
