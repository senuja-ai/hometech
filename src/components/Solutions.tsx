import { useEffect, useState } from 'react';
import { Droplets, Container, Sparkles, Building2, Wrench, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { solutions, CategoryId } from '../i18n/solutions';
import { prefillContact } from '../i18n/monitoring';
import { Link } from '../router';

export const categoryIcons: Record<CategoryId, typeof Droplets> = {
  monitoring: Droplets,
  ecosystem: Container,
  ai: Sparkles,
  business: Building2,
  support: Wrench,
};

type Area = { title: string; items: string[] };

/** The structured catalogue of products and solutions on the home page. */
export default function Solutions() {
  const { lang, t } = useLanguage();
  const c = solutions[lang].catalogue;
  const [active, setActive] = useState<CategoryId>('monitoring');

  // Detailed lists for AI, business IT and IT support come from the existing site texts.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tx = t as any;
  const fromCards = (cards: { title: string; items: string[] }[] = []): Area[] => cards.map((k) => ({ title: k.title, items: k.items }));
  const areasFor = (id: CategoryId, own?: Area[], extra?: Area): Area[] => {
    if (own) return own;
    if (id === 'ai') return fromCards(tx.AISolutions?.cards);
    if (id === 'business') return fromCards(tx.ForCompanies?.cards);
    if (id === 'support') return [...(extra ? [extra] : []), ...fromCards(tx.ForHomes?.cards)];
    return [];
  };

  // Highlight the category currently on screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id.replace('solution-', '') as CategoryId)),
      { rootMargin: '-35% 0px -55% 0px' },
    );
    c.categories.forEach((cat) => {
      const el = document.getElementById(`solution-${cat.id}`);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [c.categories]);

  return (
    <section id="solutions" className="section-pad bg-steel-50">
      <div className="container-max">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow text-steel-600">{c.eyebrow}</p>
          <h2 className="text-3xl sm:text-5xl font-semibold text-steel-800 mb-3">{c.heading}</h2>
          <p className="text-steel-500 text-lg">{c.sub}</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Category list: sticky sidebar on desktop, swipeable row on phones */}
          <nav aria-label={c.eyebrow} className="min-w-0 lg:col-span-4 xl:col-span-3">
            <ul className="flex lg:flex-col gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 lg:sticky lg:top-24">
              {c.categories.map((cat, i) => {
                const Icon = categoryIcons[cat.id];
                const on = active === cat.id;
                return (
                  <li key={cat.id} className="shrink-0">
                    <a
                      href={`#solution-${cat.id}`}
                      aria-current={on ? 'true' : undefined}
                      className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 transition-colors ${
                        on ? 'bg-steel-900 border-steel-900 text-white' : 'bg-white border-steel-200 text-steel-700 hover:border-steel-400'
                      }`}
                    >
                      <span className={`w-9 h-9 rounded-xl grid place-items-center shrink-0 ${on ? 'bg-white/10' : 'bg-steel-100'}`}>
                        <Icon className={`w-[18px] h-[18px] ${on ? 'text-mint-300' : 'text-steel-600'}`} />
                      </span>
                      <span className="text-left">
                        <span className="block text-sm font-semibold whitespace-nowrap lg:whitespace-normal">{cat.title}</span>
                        <span className={`hidden lg:block text-xs ${on ? 'text-steel-300' : 'text-steel-400'}`}>
                          {i < 2 ? `${c.flagship} · ` : ''}
                          {cat.audience.slice(0, 2).join(', ')}
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* One block per category, all with the same structure */}
          <div className="min-w-0 lg:col-span-8 xl:col-span-9 space-y-6">
            {c.categories.map((cat) => {
              const Icon = categoryIcons[cat.id];
              const areas = areasFor(cat.id, cat.areas, cat.extraArea);
              const product = Boolean(cat.link);
              return (
                <article
                  key={cat.id}
                  id={`solution-${cat.id}`}
                  className={`scroll-target rounded-[22px] border overflow-hidden ${
                    product ? 'bg-white border-steel-200 shadow-[0_24px_70px_rgba(18,59,48,0.07)]' : 'bg-white border-steel-200'
                  }`}
                >
                  <header className={`p-6 sm:p-8 ${product ? 'bg-steel-900 text-white' : 'border-b border-steel-200'}`}>
                    <div className="flex items-start gap-4">
                      <span className={`w-12 h-12 rounded-2xl grid place-items-center shrink-0 ${product ? 'bg-white/10' : 'bg-steel-100'}`}>
                        <Icon className={`w-6 h-6 ${product ? 'text-mint-300' : 'text-steel-600'}`} />
                      </span>
                      <div className="flex-1">
                        <p className={`text-xs font-bold uppercase tracking-[0.18em] mb-1.5 ${product ? 'text-mint-300' : 'text-steel-500'}`}>{cat.tag}</p>
                        <h3 className={`text-2xl sm:text-3xl font-semibold mb-2 ${product ? 'text-white' : 'text-steel-800'}`}>{cat.title}</h3>
                        <p className={`leading-relaxed max-w-2xl ${product ? 'text-steel-200' : 'text-steel-500'}`}>{cat.summary}</p>
                        <div className="flex flex-wrap items-center gap-2 mt-4">
                          <span className={`text-xs font-semibold ${product ? 'text-steel-300' : 'text-steel-400'}`}>{c.audienceLabel}:</span>
                          {cat.audience.map((a) => (
                            <span
                              key={a}
                              className={`text-xs rounded-full px-2.5 py-1 border ${product ? 'border-white/15 text-steel-100' : 'border-steel-200 text-steel-600'}`}
                            >
                              {a}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </header>

                  <div className="p-6 sm:p-8">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-steel-400 mb-4">{c.includesLabel}</p>
                    <div className={`grid sm:grid-cols-2 ${areas.length >= 4 ? 'xl:grid-cols-4' : 'xl:grid-cols-3'} gap-4`}>
                      {areas.map((ar) => (
                        <div key={ar.title} className="rounded-2xl bg-steel-50 border border-steel-100 p-4">
                          <p className="font-semibold text-steel-800 text-sm mb-2.5">{ar.title}</p>
                          <ul className="space-y-1.5">
                            {ar.items.slice(0, 6).map((it) => (
                              <li key={it} className="flex gap-2 text-[13px] text-steel-600 leading-snug">
                                <Check className="w-3.5 h-3.5 text-steel-500 shrink-0 mt-0.5" />
                                {it}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3 mt-6">
                      {cat.link && (
                        <Link
                          to={cat.link.to}
                          className="inline-flex items-center gap-2 bg-steel-600 hover:bg-steel-700 text-white font-semibold text-sm px-5 py-2.5 rounded-full transition-colors"
                        >
                          {cat.link.label}
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      )}
                      <a
                        href="#contact"
                        onClick={() => prefillContact(cat.prefill)}
                        className={`inline-flex items-center gap-2 font-semibold text-sm px-5 py-2.5 rounded-full transition-colors ${
                          cat.link
                            ? 'border border-steel-300 text-steel-700 hover:border-steel-600'
                            : 'bg-steel-600 hover:bg-steel-700 text-white'
                        }`}
                      >
                        {cat.cta}
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
