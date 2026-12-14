import { ShieldCheck, Compass, Wrench, Activity } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { solutions } from '../i18n/solutions';

const pillarIcons = [Compass, Wrench, Activity];

export default function About() {
  const { lang } = useLanguage();
  const a = solutions[lang].about;

  return (
    <section id="about" className="section-pad bg-white">
      <div className="container-max grid lg:grid-cols-5 gap-14 items-start">
        <div className="lg:col-span-3">
          <p className="eyebrow text-steel-600">{a.badge}</p>
          <h2 className="text-3xl sm:text-5xl font-semibold text-steel-800 mb-5 leading-tight">{a.heading}</h2>
          <p className="text-steel-700 text-lg sm:text-xl mb-5 leading-relaxed">{a.subtitle}</p>
          <p className="text-steel-500 leading-relaxed mb-4">{a.body}</p>
          <p className="text-steel-500 leading-relaxed">{a.body2}</p>
        </div>

        <div className="lg:col-span-2 space-y-4">
          {/* Design → Deliver → Operate */}
          <ol className="rounded-[22px] border border-steel-200 divide-y divide-steel-200 bg-steel-50">
            {a.pillars.map((p, i) => {
              const Icon = pillarIcons[i];
              return (
                <li key={p.title} className="flex gap-4 p-5">
                  <span className="w-10 h-10 rounded-full bg-white border border-steel-200 grid place-items-center shrink-0">
                    <Icon className="w-5 h-5 text-steel-600" />
                  </span>
                  <div>
                    <p className="font-semibold text-steel-800">
                      <span className="text-steel-400 mr-2">0{i + 1}</span>
                      {p.title}
                    </p>
                    <p className="text-steel-500 text-sm">{p.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="bg-steel-900 rounded-[22px] p-6 flex gap-4 items-start">
            <ShieldCheck className="w-6 h-6 text-mint-300 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-white font-semibold mb-1">{a.certifiedBadge}</h3>
              <p className="text-steel-300 text-sm leading-relaxed">{a.certifiedText}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
