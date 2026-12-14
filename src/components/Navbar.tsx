import { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone, ChevronDown, Droplets, Container, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { Lang } from '../i18n/translations';
import { Link, PAGES, useRouter } from '../router';
import DanishFlag from './flags/DanishFlag';
import UKFlag from './flags/UKFlag';

const productText = {
  en: {
    solutions: 'Solutions',
    team: 'Team',
    products: 'Products',
    monitoring: { title: 'Smart Monitoring', desc: 'WaterGuard, StableGuard, FireGuard & AgriGuard' },
    ecosystem: { title: 'Digital Ecosystem', desc: 'Container hub & connectivity for new villages' },
    newLabel: 'New',
    menu: 'Menu',
  },
  da: {
    solutions: 'Løsninger',
    team: 'Team',
    products: 'Produkter',
    monitoring: { title: 'Smart overvågning', desc: 'WaterGuard, StableGuard, FireGuard og AgriGuard' },
    ecosystem: { title: 'Digitalt økosystem', desc: 'Container-hub og forbindelse til nye landsbyer' },
    newLabel: 'Nyhed',
    menu: 'Menu',
  },
};

/** The diamond-in-a-circle mark from the Digital Ecosystem design. */
function BrandMark() {
  return (
    <span aria-hidden className="w-9 h-9 rounded-full border border-steel-400 grid place-items-center group-hover:border-steel-600 transition-colors">
      <span className="w-3.5 h-3.5 bg-steel-600 rounded-[3px] rotate-45" />
    </span>
  );
}

function LangToggle() {
  const { lang, setLang } = useLanguage();
  const btn = (l: Lang, label: string, Flag: typeof DanishFlag, title: string) => (
    <button
      onClick={() => l !== lang && setLang(l)}
      title={title}
      aria-pressed={lang === l}
      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-colors ${
        lang === l ? 'bg-white text-steel-800 shadow-sm' : 'text-steel-500 hover:text-steel-800'
      }`}
    >
      <Flag className="w-4 h-3 rounded-[2px]" />
      <span>{label}</span>
    </button>
  );
  return (
    <div className="flex items-center gap-0.5 p-0.5 rounded-full bg-steel-100 border border-steel-200 text-xs font-semibold">
      {btn('da', 'DA', DanishFlag, 'Dansk')}
      {btn('en', 'EN', UKFlag, 'English')}
    </div>
  );
}

export default function Navbar() {
  const { t, lang } = useLanguage();
  const { path } = useRouter();
  const p = productText[lang];
  const [open, setOpen] = useState(false); // mobile menu
  const [productsOpen, setProductsOpen] = useState(false); // desktop dropdown
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('');
  const dropRef = useRef<HTMLDivElement>(null);
  const isHome = path === PAGES.home;
  const onProductPage = path === PAGES.monitoring;

  const links = [
    { id: 'about', label: t.nav.about },
    { id: 'solutions', label: p.solutions },
    { id: 'why-us', label: t.nav.whyUs },
    { id: 'team', label: p.team },
    { id: 'contact', label: t.nav.contact },
  ];
  const products = [
    { to: PAGES.monitoring, icon: Droplets, ...p.monitoring, isNew: false },
    { to: PAGES.ecosystem, icon: Container, ...p.ecosystem, isNew: true },
  ];

  // Shadow once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently on screen (home page only)
  useEffect(() => {
    if (!isHome) { setActive(''); return; }
    const ids = links.map((l) => l.id);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHome, lang]);

  // Close the products dropdown on outside click or Escape
  useEffect(() => {
    if (!productsOpen) return;
    const onDown = (e: MouseEvent) => { if (!dropRef.current?.contains(e.target as Node)) setProductsOpen(false); };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setProductsOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [productsOpen]);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const linkClass = (on: boolean) =>
    `relative px-3 py-2 rounded-full text-[13.5px] font-medium whitespace-nowrap transition-colors ${
      on ? 'text-steel-800 bg-steel-100' : 'text-steel-500 hover:text-steel-800 hover:bg-steel-100/70'
    }`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b ${
        scrolled || !isHome || open
          ? 'bg-steel-50/90 backdrop-blur-xl border-steel-200 shadow-[0_8px_30px_rgba(16,46,42,0.06)]'
          : 'bg-steel-50/95 backdrop-blur-xl border-transparent'
      }`}
    >
      <div className="container-max flex items-center justify-between gap-6 h-16 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to={PAGES.home} onClick={() => setOpen(false)} className="group flex items-center gap-3 shrink-0" aria-label="MiraiTech Denmark">
          <BrandMark />
          <span className="leading-tight">
            <span className="block text-steel-800 font-bold text-[15px] tracking-tight">MiraiTech</span>
            <span className="block text-steel-500 text-[10px] font-semibold tracking-[0.2em] uppercase">Denmark</span>
          </span>
        </Link>

        {/* Desktop menu */}
        <nav className="hidden xl:flex items-center gap-0.5" aria-label="Main">
          {links.slice(0, 2).map((l) => (
            <Link key={l.id} to={`/#${l.id}`} className={linkClass(active === l.id)} aria-current={active === l.id ? 'true' : undefined}>
              {l.label}
            </Link>
          ))}

          {/* Products dropdown */}
          <div className="relative" ref={dropRef}>
            <button
              onClick={() => setProductsOpen((v) => !v)}
              aria-expanded={productsOpen}
              aria-haspopup="true"
              className={`${linkClass(onProductPage || productsOpen)} inline-flex items-center gap-1`}
            >
              {p.products}
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${productsOpen ? 'rotate-180' : ''}`} />
            </button>
            {productsOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-80 rounded-[18px] bg-white border border-steel-200 shadow-[0_24px_70px_rgba(18,59,48,0.16)] p-2">
                {products.map((pr) => {
                  const Icon = pr.icon;
                  return (
                    <Link
                      key={pr.to}
                      to={pr.to}
                      onClick={() => setProductsOpen(false)}
                      className="flex items-start gap-3 rounded-xl p-3 hover:bg-steel-50 transition-colors group"
                    >
                      <span className="w-10 h-10 rounded-xl bg-steel-900 grid place-items-center shrink-0">
                        <Icon className="w-5 h-5 text-mint-300" />
                      </span>
                      <span className="flex-1">
                        <span className="flex items-center gap-2 font-semibold text-steel-800 text-sm">
                          {pr.title}
                          {pr.isNew && <span className="text-[10px] font-bold uppercase tracking-wider bg-mint-300 text-steel-900 px-1.5 py-0.5 rounded-full">{p.newLabel}</span>}
                        </span>
                        <span className="block text-steel-500 text-xs leading-snug mt-0.5">{pr.desc}</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-steel-400 group-hover:text-steel-700 mt-0.5" />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {links.slice(2).map((l) => (
            <Link key={l.id} to={`/#${l.id}`} className={linkClass(active === l.id)} aria-current={active === l.id ? 'true' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <LangToggle />
          <a
            href="tel:+4571875494"
            className="inline-flex items-center gap-2 bg-steel-600 hover:bg-steel-700 text-white text-sm font-semibold pl-3.5 pr-4 py-2 rounded-full transition-colors"
          >
            <Phone className="w-4 h-4" />
            71 87 54 94
          </a>
        </div>

        {/* Mobile: language + menu button */}
        <div className="xl:hidden flex items-center gap-2">
          <LangToggle />
          <button
            className="w-10 h-10 grid place-items-center rounded-full text-steel-800 hover:bg-steel-100"
            onClick={() => setOpen(!open)}
            aria-label={p.menu}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="xl:hidden border-t border-steel-200 bg-steel-50 px-4 pb-6 pt-2 max-h-[calc(100vh-4rem)] overflow-y-auto">
          {links.map((l) => (
            <Link
              key={l.id}
              to={`/#${l.id}`}
              onClick={() => setOpen(false)}
              className="block py-3 text-steel-800 text-base font-medium border-b border-steel-200"
            >
              {l.label}
            </Link>
          ))}
          <p className="eyebrow text-steel-500 mt-6 mb-2">{p.products}</p>
          <div className="grid gap-2">
            {products.map((pr) => {
              const Icon = pr.icon;
              return (
                <Link key={pr.to} to={pr.to} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-2xl bg-white border border-steel-200 p-3">
                  <span className="w-10 h-10 rounded-xl bg-steel-900 grid place-items-center shrink-0">
                    <Icon className="w-5 h-5 text-mint-300" />
                  </span>
                  <span>
                    <span className="block font-semibold text-steel-800 text-sm">{pr.title}</span>
                    <span className="block text-steel-500 text-xs">{pr.desc}</span>
                  </span>
                </Link>
              );
            })}
          </div>
          <a
            href="tel:+4571875494"
            className="mt-5 flex items-center justify-center gap-2 bg-steel-600 hover:bg-steel-700 text-white font-semibold px-4 py-3 rounded-full"
          >
            <Phone className="w-4 h-4" />
            +45 71 87 54 94
          </a>
        </div>
      )}
    </header>
  );
}
