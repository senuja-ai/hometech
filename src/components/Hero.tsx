import { CheckCircle2, ArrowRight, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { solutions } from '../i18n/solutions';

export default function Hero() {
  const { lang } = useLanguage();
  const h = solutions[lang].hero;

  return (
    <section id="top" className="relative min-h-[92vh] flex items-center bg-steel-900 overflow-hidden">
      {/* Background: subtle dot grid and soft glows (no photo, for a cleaner look) */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}
      />
      <div aria-hidden className="absolute -top-32 -right-32 w-[36rem] h-[36rem] rounded-full bg-mint-300/10 blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 -left-24 w-[28rem] h-[28rem] rounded-full bg-steel-500/20 blur-3xl" />

      <div className="container-max relative z-10 px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full">
        <div className="max-w-3xl">
          <p className="eyebrow text-mint-300">{h.badge}</p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-white leading-[1.02] mb-6">
            {h.heading1}{' '}
            <span className="text-mint-300">{h.heading2}</span>
          </h1>

          <p className="text-lg sm:text-xl text-steel-200 leading-relaxed mb-10 max-w-2xl">{h.sub}</p>

          <div className="flex flex-wrap gap-3 mb-12">
            <a
              href="#solutions"
              className="inline-flex items-center gap-2 bg-mint-300 hover:bg-white text-steel-900 font-semibold px-6 py-3.5 rounded-full transition-colors"
            >
              {h.ctaPrimary}
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-white/25 hover:bg-white/10 text-white font-semibold px-6 py-3.5 rounded-full transition-colors"
            >
              {h.ctaSecondary}
            </a>
          </div>

          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 max-w-2xl">
            {h.highlights.map((hl, i) => (
              <li key={hl} className="flex items-start gap-2.5 text-steel-200 text-sm">
                {i === h.highlights.length - 1 ? (
                  <MapPin className="w-4 h-4 text-mint-300 flex-shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-mint-300 flex-shrink-0 mt-0.5" />
                )}
                {hl}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
