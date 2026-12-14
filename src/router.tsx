import { createContext, useContext, useEffect, useState, ReactNode, MouseEvent, AnchorHTMLAttributes } from 'react';

/**
 * A tiny router (no extra package needed).
 * The home page holds the general sections (about, services, team, contact).
 * Only niche products get their own page:
 *   /smart-monitoring    – WaterGuard, StableGuard, FireGuard, AgriGuard (this app)
 *   /digital-ecosystem/  – a stand-alone page in public/digital-ecosystem/
 * On Netlify, public/_redirects sends other addresses to index.html.
 */

export const PAGES = {
  home: '/',
  monitoring: '/smart-monitoring',
  ecosystem: '/digital-ecosystem/', // separate static page, not part of this app
} as const;

// Sections and the page they live on.
const MONITORING_ANCHORS = new Set(['smart-monitoring', 'monitoring-how', 'waterguard', 'stableguard', 'fireguard', 'agriguard']);
const HOME_ANCHORS = new Set([
  'top', 'about', 'solutions', 'why-us', 'team', 'contact',
  'solution-monitoring', 'solution-ecosystem', 'solution-ai', 'solution-business', 'solution-support',
]);
// Old section names from the earlier one-page site → their place in the solutions catalogue.
const RENAMED: Record<string, string> = {
  'For-Homes': 'solution-support',
  'AI-Solutions': 'solution-ai',
  'For-Companies': 'solution-business',
  products: 'solutions',
};

interface RouterValue {
  path: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterValue>({ path: '/', navigate: () => {} });

const normalise = (path: string) => path.replace(/\/+$/, '') || '/';

function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  // Give the new page a moment to appear, then scroll (the CSS adds room for the menu bar).
  setTimeout(() => {
    const el = id && document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else window.scrollTo({ top: 0 });
  }, 60);
}

/** Where a "#section" lives: e.g. "#waterguard" → "/smart-monitoring#waterguard", "#contact" → "/#contact". */
export function resolveAnchor(hash: string): string | null {
  const raw = decodeURIComponent(hash.replace(/^#/, ''));
  const id = RENAMED[raw] ?? raw;
  if (MONITORING_ANCHORS.has(id)) return id === 'smart-monitoring' ? PAGES.monitoring : `${PAGES.monitoring}#${id}`;
  if (HOME_ANCHORS.has(id)) return `/#${id}`;
  return null;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(() => normalise(window.location.pathname));

  function navigate(to: string) {
    const url = new URL(to, window.location.origin);
    if (normalise(url.pathname) === normalise(PAGES.ecosystem)) {
      window.location.href = url.href; // stand-alone page: load it normally
      return;
    }
    const samePage = normalise(url.pathname) === normalise(window.location.pathname);
    window.history.pushState({}, '', url.pathname + url.search + url.hash);
    setPath(normalise(url.pathname));
    if (url.hash) scrollToHash(url.hash);
    else if (!samePage) window.scrollTo({ top: 0 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  useEffect(() => {
    // Old links such as ithjem.dk/#waterguard (now on the Smart Monitoring page) or
    // ithjem.dk/#For-Homes (now a category in the solutions catalogue) are forwarded.
    const forwardOldLink = () => {
      const hash = window.location.hash;
      if (!hash) return;
      const target = normalise(window.location.pathname) === '/' ? resolveAnchor(hash) : null;
      if (target) {
        const url = new URL(target, window.location.origin);
        if (url.pathname + url.hash !== window.location.pathname + hash) {
          window.history.replaceState({}, '', url.pathname + url.hash);
          setPath(normalise(url.pathname));
        }
        scrollToHash(url.hash || hash);
      } else {
        scrollToHash(hash);
      }
    };
    forwardOldLink();

    const onPop = () => {
      setPath(normalise(window.location.pathname));
      if (window.location.hash) scrollToHash(window.location.hash);
    };
    window.addEventListener('popstate', onPop);

    // The address bar changed to e.g. /#waterguard while the site is open.
    const onHashChange = () => forwardOldLink();
    window.addEventListener('hashchange', onHashChange);

    // Links like href="#contact": scroll if the section is on this page, otherwise go to its page.
    const onClick = (e: globalThis.MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest('a');
      const href = a?.getAttribute('href');
      if (!a || !href || !href.startsWith('#') || href === '#') return;
      if (document.getElementById(decodeURIComponent(href.slice(1)))) return; // on this page: normal smooth scroll
      const target = resolveAnchor(href);
      if (!target) return;
      e.preventDefault();
      navigate(target);
    };
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onHashChange);
      document.removeEventListener('click', onClick);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

/** A link inside the site. Plain clicks don't reload the page; Ctrl/⌘-click still opens a new tab. */
export function Link({ to, onClick, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { navigate } = useRouter();
  function handle(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  }
  return <a href={to} onClick={handle} {...rest} />;
}
