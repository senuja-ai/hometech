import { useState, useEffect } from 'react';
import { Menu, X, Wifi } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { Lang } from '../i18n/translations';
import { Link, PAGES, useRouter } from '../router';
import DanishFlag from './flags/DanishFlag';
import UKFlag from './flags/UKFlag';

function LangToggle() {
  const { lang, setLang } = useLanguage();

  function toggle(l: Lang) {
    if (l !== lang) setLang(l);
  }

  return (
    <div className="flex items-center rounded-xl overflow-hidden border border-steel-600 text-xs font-semibold">
      <button
        onClick={() => toggle('da')}
        title="Dansk"
        className={`flex items-center gap-1.5 px-3 py-1.5 transition-colors ${
          lang === 'da'
            ? 'bg-steel-500 text-white'
            : 'text-steel-300 hover:text-white hover:bg-steel-700'
        }`}
      >
        <DanishFlag className="w-5 h-3.5 rounded-[2px]" />
        <span>DA</span>
      </button>
      <span className="w-px h-5 bg-steel-600" />
      <button
        onClick={() => toggle('en')}
        title="English"
        className={`flex items-center gap-1.5 px-3 py-1.5 transition-colors ${
          lang === 'en'
            ? 'bg-steel-500 text-white'
            : 'text-steel-300 hover:text-white hover:bg-steel-700'
        }`}
      >
        <UKFlag className="w-5 h-3.5 rounded-[2px]" />
        <span>EN</span>
      </button>
    </div>
  );
}

export default function Navbar() {
  const { t } = useLanguage();
  const { path } = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nav = t.nav as typeof t.nav & { ecosystem: string };
  // Each item is its own page now.
  const navLinks = [
    { label: nav.about, href: PAGES.about },
    { label: nav.ForHomes, href: PAGES.homes },
    { label: nav.aiSolutions, href: PAGES.ai },
    { label: nav.ForCompanies, href: PAGES.companies },
    { label: nav.monitoring, href: PAGES.monitoring },
    { label: nav.ecosystem, href: PAGES.ecosystem },
    { label: nav.contact, href: PAGES.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-steel-900 shadow-lg' : 'bg-steel-900/95'
      }`}
    >
      <div className="container-max flex items-center justify-between gap-6 h-16 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to={PAGES.home} className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 bg-steel-500 rounded-lg flex items-center justify-center group-hover:bg-steel-400 transition-colors">
            <Wifi className="w-5 h-5 text-white" />
          </div>
          <div className="leading-tight">
            <span className="block text-white font-bold text-base tracking-tight">MiraiTech</span>
            <span className="block text-steel-300 text-[10px] font-medium tracking-widest uppercase">Denmark</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden xl:flex items-center gap-3.5 2xl:gap-5">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              aria-current={path === l.href ? 'page' : undefined}
              className={`text-[13px] 2xl:text-sm font-medium whitespace-nowrap transition-colors ${
                path === l.href ? 'text-white underline decoration-mint-500 decoration-2 underline-offset-8' : 'text-steel-200 hover:text-white'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <LangToggle />
          <a
            href="tel:71 87 54 94"
            className="ml-1 bg-mint-500 hover:bg-mint-600 text-white text-sm font-semibold px-4 py-2 rounded-lg whitespace-nowrap transition-colors"
          >
            71 87 54 94
          </a>
        </nav>

        {/* Mobile: lang toggle + hamburger */}
        <div className="xl:hidden flex items-center gap-3">
          <LangToggle />
          <button
            className="text-white p-1"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="xl:hidden bg-steel-900 border-t border-steel-800 px-4 pb-4">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              onClick={() => setOpen(false)}
              aria-current={path === l.href ? 'page' : undefined}
              className={`block py-3 text-sm font-medium border-b border-steel-800 last:border-0 transition-colors ${
                path === l.href ? 'text-white' : 'text-steel-200 hover:text-white'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="tel:+4571875494"
            className="mt-3 block text-center bg-mint-500 hover:bg-mint-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
          >
            +45 7187 5494
          </a>
        </div>
      )}
    </header>
  );
}
