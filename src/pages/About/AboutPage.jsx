import { Award, CheckCircle2, HeartHandshake, HeartPulse } from 'lucide-react';
import TopHeader from '../../components/navigation/TopHeader';

export default function AboutPage() {
  return (
    <div className="animate-fade-up">
      <TopHeader
        title="About GreenApple"
        subtitle="Compassionate Healthcare, Right at Home"
        showBack
      />

      <div className="space-y-4 px-4 pt-4">
        {/* Company Intro */}
        <section className="rounded-3xl bg-gradient-to-br from-brand-700 to-brand-900 p-5 text-white shadow-md">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
            <HeartPulse className="h-6 w-6" />
          </div>
          <h2 className="mt-3 text-lg font-extrabold">
            GreenApple Healthcare
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-brand-50/90">
            GreenApple Healthcare is dedicated to delivering dependable,
            compassionate in-home healthcare services that help patients and
            families feel supported, respected, and comfortable at home.
          </p>
        </section>

        {/* Founder Introduction */}
        <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-brand-700">
            <Award className="h-5 w-5" />
            <h3 className="text-sm font-extrabold text-slate-900">
              Founder: Dorothy Ewusie
            </h3>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            GreenApple Healthcare was founded by <strong>Dorothy Ewusie</strong>,
            who brings <strong>17 years of nursing experience</strong> to
            leading our care team. Her clinical background and dedication to
            patient-centered service shape every care plan we deliver.
          </p>
        </section>

        {/* Mission & Vision */}
        <section className="grid grid-cols-1 gap-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-extrabold text-slate-900">
              Our Mission
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              To provide high-quality, compassionate home healthcare services
              tailored to each individual’s needs, promoting dignity and comfort
              in the home environment.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-extrabold text-slate-900">
              Our Vision
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              To be a trusted partner for families seeking attentive, reliable
              in-home nursing, therapy, and personal care support.
            </p>
          </div>
        </section>

        {/* Healthcare Philosophy & Why Choose */}
        <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <HeartHandshake className="h-5 w-5 text-brand-700" />
            <h3 className="text-sm font-extrabold text-slate-900">
              Our Healthcare Philosophy
            </h3>
          </div>
          <ul className="mt-3 space-y-2">
            {[
              'Qualified, licensed healthcare professionals',
              'Personalized care plans built around your routine',
              'Respectful, dignified care in the comfort of home',
              'Clear, compassionate communication with families',
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs text-slate-600"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
