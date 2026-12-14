import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { solutions } from '../i18n/solutions';
import { Link } from '../router';
import { categoryIcons } from './Solutions';

/** Compact list of all solutions near the bottom of the page. */
export default function SolutionsBand() {
  const { lang } = useLanguage();
  const s = solutions[lang];
  return (
    <section aria-labelledby="band-heading" className="px-4 sm:px-6 lg:px-8 py-20 bg-steel-900 text-white">
      <div className="container-max">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow text-mint-300">{s.band.eyebrow}</p>
            <h2 id="band-heading" className="text-3xl sm:text-4xl font-semibold">{s.band.heading}</h2>
          </div>
          <p className="text-steel-300 max-w-md">{s.band.note}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {s.catalogue.categories.map((cat) => {
            const Icon = categoryIcons[cat.id];
            const to = cat.link ? cat.link.to : `/#solution-${cat.id}`;
            return (
              <Link
                key={cat.id}
                to={to}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-mint-300/40 p-5 flex flex-col gap-3 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <Icon className="w-5 h-5 text-mint-300" />
                  <ArrowUpRight className="w-4 h-4 text-steel-400 group-hover:text-mint-300 transition-colors" />
                </div>
                <p className="font-semibold leading-snug">{cat.title}</p>
                <p className="text-steel-400 text-xs leading-relaxed">{cat.audience.slice(0, 3).join(' · ')}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
