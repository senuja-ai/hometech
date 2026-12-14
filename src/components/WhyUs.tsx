import { Layers, Unlock, FlaskConical, ShieldCheck, BadgeCheck, LifeBuoy } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { solutions } from '../i18n/solutions';

const icons = [Layers, Unlock, FlaskConical, ShieldCheck, BadgeCheck, LifeBuoy];

export default function WhyUs() {
  const { lang } = useLanguage();
  const w = solutions[lang].whyUs;

  return (
    <section id="why-us" className="section-pad bg-white">
      <div className="container-max">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow text-steel-600">{w.badge}</p>
          <h2 className="text-3xl sm:text-5xl font-semibold text-steel-800 mb-3">{w.heading}</h2>
          <p className="text-steel-500 text-lg">{w.subtitle}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-steel-200 rounded-[22px] overflow-hidden border border-steel-200">
          {w.reasons.map((r, i) => {
            const Icon = icons[i];
            return (
              <div key={r.title} className="bg-white p-7 group">
                <Icon className="w-6 h-6 text-steel-600 mb-4" />
                <h3 className="font-semibold text-steel-800 text-lg mb-1.5">{r.title}</h3>
                <p className="text-steel-500 text-sm leading-relaxed">{r.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
