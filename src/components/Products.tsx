import { Droplets, Warehouse, Flame, Sprout, Container, RadioTower, Satellite, Cable, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Link, PAGES } from '../router';

// The niche products, each with its own page.
const text = {
  en: {
    eyebrow: 'Our products',
    heading: 'Specialist solutions, each with its own page',
    sub: 'Beyond everyday IT help, we design, install and operate two product families.',
    open: 'Explore',
    newLabel: 'New',
    monitoring: {
      tag: 'Flagship · LoRaWAN',
      title: 'Smart Monitoring',
      text: 'WaterGuard, StableGuard, FireGuard and AgriGuard: wireless sensors that warn early about leaks, fire risk, stable climate and farm water.',
      chips: ['WaterGuard', 'StableGuard', 'FireGuard', 'AgriGuard'],
    },
    ecosystem: {
      tag: 'For villages & developments',
      title: 'Future-Proof Digital Ecosystem',
      text: 'A container service hub, fibre or wireless home connections, LoRaWAN and one resident platform for new villages and housing developments.',
      chips: ['Container hub', 'LoRaWAN', '5G/LTE & Starlink', 'Fibre or P2MP'],
    },
  },
  da: {
    eyebrow: 'Vores produkter',
    heading: 'Specialløsninger med hver deres side',
    sub: 'Ud over IT-hjælp i hverdagen designer, installerer og driver vi to produktfamilier.',
    open: 'Udforsk',
    newLabel: 'Nyhed',
    monitoring: {
      tag: 'Flagskib · LoRaWAN',
      title: 'Smart overvågning',
      text: 'WaterGuard, StableGuard, FireGuard og AgriGuard: trådløse sensorer, der advarer tidligt om lækager, brandrisiko, staldklima og vand i landbruget.',
      chips: ['WaterGuard', 'StableGuard', 'FireGuard', 'AgriGuard'],
    },
    ecosystem: {
      tag: 'Til landsbyer og byggerier',
      title: 'Fremtidssikret digitalt økosystem',
      text: 'En servicehub i en container, fiber eller trådløs forbindelse til boligerne, LoRaWAN og én beboerplatform til nye landsbyer og boligbyggerier.',
      chips: ['Container-hub', 'LoRaWAN', '5G/LTE og Starlink', 'Fiber eller P2MP'],
    },
  },
};

export default function Products() {
  const { lang } = useLanguage();
  const p = text[lang];
  const cards = [
    { ...p.monitoring, to: PAGES.monitoring, icons: [Droplets, Warehouse, Flame, Sprout], isNew: false },
    { ...p.ecosystem, to: PAGES.ecosystem, icons: [Container, RadioTower, Satellite, Cable], isNew: true },
  ];
  return (
    <section id="products" className="section-pad bg-steel-900 text-white relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-32 w-[34rem] h-[34rem] rounded-full bg-mint-300/10 blur-3xl" />
      <div className="container-max relative">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow text-mint-300">{p.eyebrow}</p>
          <h2 className="text-3xl sm:text-5xl font-semibold mb-4">{p.heading}</h2>
          <p className="text-steel-200 text-lg">{p.sub}</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          {cards.map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="group relative rounded-[22px] bg-white/[0.04] border border-white/10 hover:border-mint-300/50 hover:bg-white/[0.07] p-7 sm:p-9 flex flex-col transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex -space-x-2">
                  {c.icons.map((Icon, i) => (
                    <span key={i} className="w-11 h-11 rounded-full bg-steel-800 ring-2 ring-steel-900 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-mint-300" />
                    </span>
                  ))}
                </div>
                {c.isNew && <span className="text-[11px] font-bold uppercase tracking-widest bg-mint-300 text-steel-900 px-2.5 py-1 rounded-full">{p.newLabel}</span>}
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-mint-300 mb-3">{c.tag}</p>
              <h3 className="text-2xl sm:text-3xl font-semibold mb-3">{c.title}</h3>
              <p className="text-steel-200 leading-relaxed mb-6">{c.text}</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {c.chips.map((chip) => (
                  <span key={chip} className="text-xs text-steel-100 border border-white/15 rounded-full px-3 py-1">{chip}</span>
                ))}
              </div>
              <span className="mt-auto inline-flex items-center gap-2 font-semibold text-mint-300">
                {p.open}
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
