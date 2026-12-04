import { ArrowRight, ArrowUpRight, CalendarPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ServiceCard({
  service,
  compact = false,
  grid = false,
  featured = false,
}) {
  const navigate = useNavigate();

  if (grid) {
    return (
      <div
        onClick={() => navigate(`/services/${service.id}`)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            navigate(`/services/${service.id}`);
          }
        }}
        className={`group flex cursor-pointer flex-col justify-between rounded-2xl p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] ${
          featured
            ? 'bg-gradient-to-br from-brand-700 to-brand-500 text-white'
            : 'border border-brand-100/80 bg-white text-slate-900'
        }`}
      >
        <div>
          <div className="flex items-center gap-2.5">
            <img
              src={service.image}
              alt={service.name}
              loading="lazy"
              className="h-11 w-11 shrink-0 rounded-xl object-cover ring-2 ring-white/40"
            />
            <div className="min-w-0">
              <h3
                className={`line-clamp-2 text-xs font-bold leading-snug ${
                  featured ? 'text-white' : 'text-slate-900'
                }`}
              >
                {service.name}
              </h3>
            </div>
          </div>
          <p
            className={`mt-2.5 line-clamp-2 text-[11px] leading-relaxed ${
              featured ? 'text-brand-50/90' : 'text-slate-500'
            }`}
          >
            {service.category}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span
            className={`text-[10px] font-semibold ${
              featured ? 'text-brand-100' : 'text-brand-700'
            }`}
          >
            View Details
          </span>
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full transition group-hover:scale-105 ${
              featured
                ? 'bg-white/20 text-white'
                : 'bg-brand-50 text-brand-700'
            }`}
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    );
  }

  if (compact) {
    return (
      <div
        onClick={() => navigate(`/services/${service.id}`)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            navigate(`/services/${service.id}`);
          }
        }}
        className="group flex w-[225px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-brand-100/80 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99]"
      >
        <div className="relative h-32 w-full overflow-hidden bg-brand-50">
          <img
            src={service.image}
            alt={service.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
          <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold text-brand-800 backdrop-blur-sm">
            {service.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between p-3.5">
          <div>
            <h3 className="text-sm font-bold text-slate-900 group-hover:text-brand-700">
              {service.name}
            </h3>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
              {service.shortDescription}
            </p>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs font-semibold text-brand-700">
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => navigate(`/services/${service.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          navigate(`/services/${service.id}`);
        }
      }}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-brand-100/80 bg-white shadow-sm transition hover:shadow-md"
    >
      <div className="relative h-36 w-full overflow-hidden bg-brand-50">
        <img
          src={service.image}
          alt={service.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-brand-800 shadow-sm backdrop-blur-sm">
          {service.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-700">
            {service.name}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            {service.shortDescription}
          </p>
        </div>

        <div className="mt-3.5 flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/services/${service.id}`);
            }}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-brand-200 bg-brand-50/70 px-3 py-2 text-xs font-semibold text-brand-800 transition hover:bg-brand-100 active:scale-[0.98]"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/book?service=${service.id}`);
            }}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-700 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-brand-800 active:scale-[0.98]"
          >
            <CalendarPlus className="h-3.5 w-3.5" />
            Request
          </button>
        </div>
      </div>
    </div>
  );
}
