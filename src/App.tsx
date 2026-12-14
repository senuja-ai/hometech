import { useEffect } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { RouterProvider, useRouter, PAGES } from './router';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Solutions from './components/Solutions';
import SolutionsBand from './components/SolutionsBand';
import { solutions } from './i18n/solutions';
import SmartMonitoring from './components/SmartMonitoring';
import Team from './components/Team';
import WhyUs from './components/WhyUs';
import Contact from './components/Contact';
import Footer from './components/Footer';

// The home page keeps all general sections; only niche products have their own page.
// (The Digital Ecosystem page is a separate file: public/digital-ecosystem/index.html.)
function Pages() {
  const { path } = useRouter();
  const { lang } = useLanguage();
  const isMonitoring = path === PAGES.monitoring;

  useEffect(() => {
    document.title = isMonitoring
      ? (lang === 'da' ? 'Smart overvågning' : 'Smart Monitoring') + ' – MiraiTech Denmark'
      : solutions[lang].titles.home;
  }, [isMonitoring, lang]);

  if (isMonitoring) {
    return (
      <main className="pt-16">
        <SmartMonitoring />
        <Contact />
      </main>
    );
  }
  return (
    <main>
      <Hero />
      <About />
      <Solutions />
      <WhyUs />
      <Team />
      <SolutionsBand />
      <Contact />
    </main>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <RouterProvider>
        <div className="min-h-screen font-sans">
          <Navbar />
          <Pages />
          <Footer />
        </div>
      </RouterProvider>
    </LanguageProvider>
  );
}
