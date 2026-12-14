import { Home, Sparkles, Building2, Droplets, Container, Users, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Link, PAGES } from '../router';

// Home-page overview: one card per page of the site.
const text = {
  en: {
    badge: 'What we do',
    heading: 'One partner for your digital everyday',
    subtitle: 'From IT help at home to monitoring and complete digital infrastructure for new communities.',
    more: 'Read more',
    cards: [
      { to: PAGES.homes, icon: Home, title: 'For Homes', text: 'Friendly IT help at home: Wi-Fi, devices, setup and support.' },
      { to: PAGES.ai, icon: Sparkles, title: 'AI Solutions', text: 'Practical AI for people and businesses: assistants, local models and cost optimisation.' },
      { to: PAGES.companies, icon: Building2, title: 'For Companies', text: 'Networks, servers, automation and training for small and medium businesses.' },
      { to: PAGES.monitoring, icon: Droplets, title: 'Smart Monitoring', text: 'WaterGuard, StableGuard, FireGuard and AgriGuard: early warnings with LoRaWAN sensors.' },
      { to: PAGES.ecosystem, icon: Container, title: 'Digital Ecosystem', text: 'A container hub, connectivity and smart services for new villages and housing developments.', isNew: true },
      { to: PAGES.about, icon: Users, title: 'About us', text: 'Who we are, the team behind MiraiTech Denmark and why customers choose us.' },
    ],
    newLabel: 'New',
  },
  da: {
    badge: 'Det gør vi',
    heading: 'Én partner til din digitale hverdag',
    subtitle: 'Fra IT-hjælp i hjemmet til overvågning og komplet digital infrastruktur til nye fællesskaber.',
    more: 'Læs mere',
    cards: [
      { to: PAGES.homes, icon: Home, title: 'Til boliger', text: 'Venlig IT-hjælp derhjemme: Wi-Fi, enheder, opsætning og support.' },
      { to: PAGES.ai, icon: Sparkles, title: 'AI-løsninger', text: 'Praktisk AI til private og virksomheder: assistenter, lokale modeller og lavere omkostninger.' },
      { to: PAGES.companies, icon: Building2, title: 'Til virksomheder', text: 'Netværk, servere, automatisering og undervisning til små og mellemstore virksomheder.' },
      { to: PAGES.monitoring, icon: Droplets, title: 'Overvågning', text: 'WaterGuard, StableGuard, FireGuard og AgriGuard: tidlige advarsler med LoRaWAN-sensorer.' },
      { to: PAGES.ecosystem, icon: Container, title: 'Digitalt økosystem', text: 'En container-hub, forbindelse og smarte services til nye landsbyer og boligbyggerier.', isNew: true },
      { to: PAGES.about, icon: Users, title: 'Om os', text: 'Hvem vi er, holdet bag MiraiTech Denmark, og hvorfor kunderne vælger os.' },
    ],
    newLabel: 'Nyhed',
  },
};

export default function Overview() {
  const { lang } = useLanguage();
  const o = text[lang];
  return (
    <section className="section-pad bg-steel-50">
      <div className="container-max">
        <div className="text-center mb-12">
          <span className="inline-block bg-steel-100 text-steel-600 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            {o.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-steel-900 mb-3">{o.heading}</h2>
          <p className="text-steel-500 text-lg max-w-xl mx-auto">{o.subtitle}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {o.cards.map((c) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.to}
                to={c.to}
                className="group bg-white rounded-2xl border border-steel-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-steel-800 rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-steel-100" />
                  </div>
                  {'isNew' in c && c.isNew && (
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-white bg-mint-500 px-2 py-1 rounded-full">{o.newLabel}</span>
                  )}
                </div>
                <h3 className="font-bold text-lg text-steel-900 mb-2">{c.title}</h3>
                <p className="text-steel-600 text-sm leading-relaxed flex-1">{c.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-steel-600 group-hover:text-steel-900">
                  {o.more}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
