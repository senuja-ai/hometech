import { useState } from 'react';
import {
  Users,
  Building2,
  LayoutDashboard,
  Home,
  Map,
  Repeat,
  Droplets,
  Zap,
  Container,
  Cable,
  RadioTower,
  Satellite,
  Wifi,
  Smartphone,
  Sprout,
  CloudLightning,
  PawPrint,
  Wrench,
  Lock,
  Network,
  BatteryCharging,
  Layers,
  ShieldCheck,
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Mail,
  Phone,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ecosystem } from '../i18n/ecosystem';
import { prefillContact } from '../i18n/monitoring';
import { Link } from '../router';

const audienceIcons = [Users, LayoutDashboard, Building2];
const ideaIcons = [Home, Map, Repeat];
const whyIcons = [Droplets, Zap, Repeat];
const netIcons = [Cable, RadioTower];
const hubIcons = [Lock, Network, BatteryCharging];
const moduleIcons: Record<string, typeof Home> = {
  fibre: Cable,
  lora: RadioTower,
  upstream: Satellite,
  wireless: Wifi,
  mobile: Smartphone,
  home: Droplets,
  land: Sprout,
  threat: CloudLightning,
  pet: PawPrint,
  support: Wrench,
  portal: LayoutDashboard,
  ops: Map,
};

type Cat = 'all' | 'connect' | 'living' | 'protect';

export default function DigitalEcosystem() {
  const { lang } = useLanguage();
  const e = ecosystem[lang];
  const [cat, setCat] = useState<Cat>('all');
  const enquire = () => prefillContact(e.prefill);
  const shown = e.modules.filter((m) => cat === 'all' || m.cat === cat);

  return (
    <section id="digital-ecosystem">
      {/* ───────────── Hero ───────────── */}
      <div className="relative bg-steel-950 text-white overflow-hidden section-pad">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 -right-40 w-[36rem] h-[36rem] rounded-full bg-steel-600/20 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 w-[30rem] h-[30rem] rounded-full bg-mint-500/10 blur-3xl" />
        </div>
        <div className="container-max relative grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-3">
            <span className="inline-block bg-mint-500/15 text-mint-500 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-5">
              {e.badge}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none mb-5">{e.title}</h1>
            <p className="text-steel-300 text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl">{e.lead}</p>
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <a
                href="#contact"
                onClick={enquire}
                className="inline-flex items-center justify-center gap-2 bg-mint-500 hover:bg-mint-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                {e.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#eco-modules"
                className="inline-flex items-center justify-center gap-2 border border-steel-600 hover:border-steel-400 hover:bg-steel-800 text-steel-100 font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                {e.ctaSecondary}
                <ChevronDown className="w-4 h-4" />
              </a>
            </div>
            <p className="text-steel-400 text-sm max-w-xl">{e.conceptNote}</p>
          </div>

          {/* Who it is for */}
          <div className="lg:col-span-2 grid gap-3">
            {e.audience.map((a, i) => {
              const Icon = audienceIcons[i];
              return (
                <div key={a.title} className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-5 py-4">
                  <div className="w-11 h-11 rounded-xl bg-steel-600/40 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-steel-100" />
                  </div>
                  <div>
                    <p className="font-semibold">{a.title}</p>
                    <p className="text-steel-300 text-sm">{a.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ───────────── The idea ───────────── */}
      <div className="section-pad bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <span className="inline-block bg-steel-100 text-steel-600 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              {e.ideaEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-steel-900 mb-3 max-w-3xl mx-auto">{e.ideaHeading}</h2>
            <p className="text-steel-500 text-lg max-w-2xl mx-auto">{e.ideaText}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {e.idea.map((x, i) => {
              const Icon = ideaIcons[i];
              return (
                <div key={x.title} className="bg-steel-50 rounded-2xl p-6 border border-steel-100">
                  <div className="w-12 h-12 bg-steel-800 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-steel-100" />
                  </div>
                  <h3 className="font-bold text-lg text-steel-900 mb-2">{x.title}</h3>
                  <p className="text-steel-600 leading-relaxed">{x.text}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-16 grid lg:grid-cols-3 gap-10 items-start">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-steel-900 mb-3">{e.whyHeading}</h2>
              <p className="text-steel-500">{e.whyText}</p>
            </div>
            <div className="lg:col-span-2 grid sm:grid-cols-3 gap-4">
              {e.why.map((x, i) => {
                const Icon = whyIcons[i];
                return (
                  <div key={x.title} className="rounded-2xl border border-steel-100 p-5 shadow-sm">
                    <Icon className="w-6 h-6 text-mint-500 mb-3" />
                    <h3 className="font-bold text-steel-900 mb-2">{x.title}</h3>
                    <p className="text-steel-600 text-sm leading-relaxed">{x.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ───────────── Connectivity ───────────── */}
      <div className="section-pad bg-steel-50">
        <div className="container-max">
          <div className="text-center mb-12">
            <span className="inline-block bg-steel-100 text-steel-600 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              {e.netEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-steel-900 mb-3">{e.netHeading}</h2>
            <p className="text-steel-500 text-lg max-w-2xl mx-auto">{e.netText}</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            {e.net.map((n, i) => {
              const Icon = netIcons[i];
              return (
                <div key={n.title} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-steel-100 flex flex-col">
                  <div className="bg-gradient-to-br from-steel-700 to-steel-900 px-6 sm:px-8 pt-7 pb-6 text-white">
                    <span className="inline-block bg-white/10 text-steel-100 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full mb-4">
                      {n.tag}
                    </span>
                    <div className="flex items-center gap-3">
                      <Icon className="w-7 h-7 text-mint-500 flex-shrink-0" />
                      <h3 className="text-2xl font-extrabold">{n.title}</h3>
                    </div>
                  </div>
                  <div className="px-6 sm:px-8 py-6 flex-1 flex flex-col gap-4">
                    <p className="text-steel-700 leading-relaxed">{n.text}</p>
                    <div className="grid sm:grid-cols-2 gap-3 mt-auto">
                      <div className="bg-steel-50 rounded-xl p-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-steel-500 mb-1">{e.residentLabel}</p>
                        <p className="text-sm text-steel-800">{n.resident}</p>
                      </div>
                      <div className="bg-steel-50 rounded-xl p-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-steel-500 mb-1">{e.companyLabel}</p>
                        <p className="text-sm text-steel-800">{n.company}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ───────────── Container hub ───────────── */}
      <div className="section-pad bg-steel-900 text-white">
        <div className="container-max grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="inline-block bg-white/10 text-steel-100 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
              {e.hubEyebrow}
            </span>
            <div className="flex items-center gap-3 mb-4">
              <Container className="w-8 h-8 text-mint-500" />
              <h2 className="text-3xl sm:text-4xl font-extrabold">{e.hubHeading}</h2>
            </div>
            <p className="text-steel-300 text-lg leading-relaxed mb-6">{e.hubText}</p>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <Satellite className="w-5 h-5 text-mint-500" />
                <h3 className="font-bold">{e.uplinksTitle}</h3>
              </div>
              <p className="text-steel-300 text-sm leading-relaxed">{e.uplinksText}</p>
            </div>
            <ul className="space-y-4">
              {e.hubPoints.map((p, i) => {
                const Icon = hubIcons[i];
                return (
                  <li key={p.title} className="flex gap-3">
                    <Icon className="w-5 h-5 text-mint-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">{p.title}</p>
                      <p className="text-steel-300 text-sm leading-relaxed">{p.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Layer diagram */}
          <div>
            <div className="space-y-2">
              {e.layers.map((l, i) => (
                <div key={l.title}>
                  <div
                    className={`rounded-2xl px-5 py-4 border ${
                      i === e.layers.length - 1 ? 'bg-mint-500/15 border-mint-500/40' : 'bg-white/5 border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {i === e.layers.length - 1 ? <Container className="w-4 h-4 text-mint-500" /> : <Layers className="w-4 h-4 text-steel-300" />}
                      <p className="font-semibold">{l.title}</p>
                    </div>
                    <p className="text-steel-300 text-sm">{l.text}</p>
                  </div>
                  {i < e.layers.length - 1 && <div aria-hidden className="text-center text-steel-500 leading-none py-0.5">↕</div>}
                </div>
              ))}
            </div>
            <p className="text-steel-400 text-xs mt-4 leading-relaxed">{e.inside}</p>
          </div>
        </div>
      </div>

      {/* ───────────── Modules ───────────── */}
      <div id="eco-modules" className="section-pad bg-white scroll-mt-16">
        <div className="container-max">
          <div className="text-center mb-8">
            <span className="inline-block bg-steel-100 text-steel-600 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              {e.modEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-steel-900 mb-3">{e.modHeading}</h2>
            <p className="text-steel-500 text-lg max-w-2xl mx-auto">{e.modText}</p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-8" role="tablist">
            {(['all', 'connect', 'living', 'protect'] as Cat[]).map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                  cat === c ? 'bg-steel-800 text-white border-steel-800' : 'bg-white text-steel-700 border-steel-200 hover:border-steel-400'
                }`}
              >
                {e.cats[c]}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {shown.map((m) => {
              const Icon = moduleIcons[m.id] ?? Layers;
              return (
                <div key={m.id} className="rounded-2xl border border-steel-100 p-5 shadow-sm hover:shadow-lg transition-shadow flex flex-col">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="w-11 h-11 bg-steel-100 rounded-xl flex items-center justify-center">
                      <Icon className="w-5 h-5 text-steel-700" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-mint-600 bg-mint-500/10 px-2 py-1 rounded-full text-right">
                      {m.stage}
                    </span>
                  </div>
                  <h3 className="font-bold text-steel-900 mb-1.5">{m.name}</h3>
                  <p className="text-steel-600 text-sm leading-relaxed flex-1">{m.desc}</p>
                  {m.link && (
                    <Link to={m.link} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-steel-600 hover:text-steel-900">
                      {e.readMore}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ───────────── Rollout ───────────── */}
      <div className="section-pad bg-steel-50">
        <div className="container-max">
          <div className="text-center mb-12">
            <span className="inline-block bg-steel-100 text-steel-600 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              {e.rollEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-steel-900 mb-3">{e.rollHeading}</h2>
            <p className="text-steel-500 text-lg max-w-2xl mx-auto">{e.rollText}</p>
          </div>
          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {e.phases.map((p, i) => (
              <li key={p.name} className="bg-white rounded-2xl border border-steel-100 p-6 flex flex-col">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-9 h-9 rounded-full bg-steel-800 text-white font-bold flex items-center justify-center">{i + 1}</span>
                  <span className="text-xs font-semibold uppercase tracking-widest text-steel-500">{p.name}</span>
                </div>
                <h3 className="font-bold text-steel-900 mb-2">{p.title}</h3>
                <p className="text-steel-600 text-sm leading-relaxed flex-1">{p.text}</p>
                <p className="mt-4 text-xs text-steel-700 bg-steel-50 rounded-lg px-3 py-2">
                  <span className="font-semibold">{e.gateLabel}:</span> {p.gate}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-14">
            <h3 className="text-xl sm:text-2xl font-extrabold text-steel-900 mb-6 text-center">{e.trustHeading}</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {e.trust.map((x) => (
                <div key={x.title} className="flex gap-3 bg-white rounded-2xl border border-steel-100 p-5">
                  <ShieldCheck className="w-5 h-5 text-mint-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-steel-900">{x.title}</p>
                    <p className="text-steel-600 text-sm leading-relaxed">{x.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ───────────── Call to action ───────────── */}
      <div className="section-pad bg-steel-950 text-white">
        <div className="container-max grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">{e.ctaHeading}</h2>
            <p className="text-steel-300 text-lg leading-relaxed">{e.ctaText}</p>
          </div>
          <div>
            <ul className="space-y-3 mb-6">
              {e.ctaSteps.map((s) => (
                <li key={s} className="flex gap-2 text-steel-200 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-mint-500 flex-shrink-0 mt-0.5" />
                  {s}
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#contact"
                onClick={enquire}
                className="inline-flex items-center justify-center gap-2 bg-mint-500 hover:bg-mint-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                {e.ctaButton}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="mailto:support@ithjem.dk" className="inline-flex items-center justify-center gap-2 text-steel-300 hover:text-white text-sm px-2">
                <Mail className="w-4 h-4" /> support@ithjem.dk
              </a>
              <a href="tel:+4571875494" className="inline-flex items-center justify-center gap-2 text-steel-300 hover:text-white text-sm px-2">
                <Phone className="w-4 h-4" /> +45 71 87 54 94
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
