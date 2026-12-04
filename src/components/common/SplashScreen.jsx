import { HeartPulse } from 'lucide-react';

export default function SplashScreen({ onFinish }) {
  return (
    <div
      onClick={onFinish}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-100"
    >
      <div className="relative flex h-full w-full max-w-[430px] flex-col items-center justify-between bg-gradient-to-b from-brand-50 via-white to-brand-100/70 px-8 py-16 shadow-2xl">
        <div />

        <div className="flex flex-col items-center text-center animate-fade-up">
          <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-brand-700 text-white shadow-lg shadow-brand-700/25">
            <span className="absolute inset-0 rounded-3xl border-2 border-brand-500 animate-pulse-ring" />
            <HeartPulse className="h-12 w-12" strokeWidth={2} />
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            GreenApple <span className="text-brand-700">Healthcare</span>
          </h1>
          <p className="mt-2.5 max-w-[260px] text-sm font-medium leading-relaxed text-slate-600">
            Compassionate Healthcare, Right at Home.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="h-1.5 w-32 overflow-hidden rounded-full bg-brand-100">
            <div className="h-full w-1/2 animate-[pulse_1.2s_ease-in-out_infinite] rounded-full bg-brand-600" />
          </div>
          <span className="text-xs font-medium text-slate-400">
            Loading your care experience...
          </span>
        </div>
      </div>
    </div>
  );
}
