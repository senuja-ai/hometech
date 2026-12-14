import { useEffect } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { RouterProvider, useRouter, PAGES } from './router';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Overview from './components/Overview';
import About from './components/About';
import ForHomes from './components/ForHomes';
import ForCompanies from './components/ForCompanies';
import AISolutions from './components/AISolutions';
import SmartMonitoring from './components/SmartMonitoring';
import DigitalEcosystem from './components/DigitalEcosystem';
import Team from './components/Team';
import WhyUs from './components/WhyUs';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Each page of the site, and its browser-tab title.
const ROUTES: Record<string, { render: () => JSX.Element; title: { en: string; da: string } }> = {
  [PAGES.home]: {
    render: () => (<><Hero /><Overview /><WhyUs /></>),
    title: { en: 'MiraiTech Denmark – IT help at home', da: 'MiraiTech Denmark – IT-hjælp i hjemmet' },
  },
  [PAGES.homes]: { render: () => <ForHomes />, title: { en: 'For Homes', da: 'Til boliger' } },
  [PAGES.ai]: { render: () => <AISolutions />, title: { en: 'AI Solutions', da: 'AI-løsninger' } },
  [PAGES.companies]: { render: () => <ForCompanies />, title: { en: 'For Companies', da: 'Til virksomheder' } },
  [PAGES.monitoring]: { render: () => <SmartMonitoring />, title: { en: 'Smart Monitoring', da: 'Overvågning' } },
  [PAGES.ecosystem]: { render: () => <DigitalEcosystem />, title: { en: 'Future-Proof Digital Ecosystem', da: 'Fremtidssikret digitalt økosystem' } },
  [PAGES.about]: { render: () => (<><About /><Team /></>), title: { en: 'About us', da: 'Om os' } },
  [PAGES.contact]: { render: () => <Contact />, title: { en: 'Contact', da: 'Kontakt' } },
};

function Pages() {
  const { path } = useRouter();
  const { lang } = useLanguage();
  const route = ROUTES[path] ?? ROUTES[PAGES.home]; // unknown address → home page
  const isHome = route === ROUTES[PAGES.home];

  useEffect(() => {
    document.title = isHome ? route.title[lang] : `${route.title[lang]} – MiraiTech Denmark`;
  }, [route, lang, isHome]);

  // Room for the fixed navigation bar on every page except the full-screen home hero.
  return <main className={isHome ? '' : 'pt-16'}>{route.render()}</main>;
}

export default function App() {
  return (
    <LanguageProvider>
      <RouterProvider>
        <div className="min-h-screen font-sans flex flex-col">
          <Navbar />
          <div className="flex-1">
            <Pages />
          </div>
          <Footer />
        </div>
      </RouterProvider>
    </LanguageProvider>
  );
}
