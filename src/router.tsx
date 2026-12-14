import { createContext, useContext, useEffect, useState, ReactNode, MouseEvent, AnchorHTMLAttributes } from 'react';

/**
 * A tiny page router (no extra package needed).
 * Pages have clean addresses like /monitoring. On Netlify, public/_redirects
 * sends every address to index.html so refreshing or sharing a page works.
 */

export const PAGES = {
  home: '/',
  homes: '/homes',
  ai: '/ai-solutions',
  companies: '/companies',
  monitoring: '/smart-monitoring',
  ecosystem: '/digital-ecosystem',
  about: '/about',
  contact: '/contact',
} as const;

// Old one-page anchors (e.g. ithjem.dk/#waterguard, buttons with href="#contact")
// and the page that now holds them.
const ANCHOR_PAGES: Record<string, string> = {
  about: PAGES.about,
  team: PAGES.about,
  'why-us': PAGES.home,
  'For-Homes': PAGES.homes,
  'AI-Solutions': PAGES.ai,
  'For-Companies': PAGES.companies,
  'smart-monitoring': PAGES.monitoring,
  'monitoring-how': PAGES.monitoring,
  waterguard: PAGES.monitoring,
  stableguard: PAGES.monitoring,
  fireguard: PAGES.monitoring,
  agriguard: PAGES.monitoring,
  'digital-ecosystem': PAGES.ecosystem,
  contact: PAGES.contact,
};

// Anchors that are the top of their page (no need to scroll to them).
const PAGE_TOP_ANCHORS = new Set(['about', 'For-Homes', 'AI-Solutions', 'For-Companies', 'smart-monitoring', 'digital-ecosystem', 'contact']);

interface RouterValue {
  path: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterValue>({ path: '/', navigate: () => {} });

function normalise(path: string) {
  const p = path.replace(/\/+$/, '') || '/';
  return p;
}

function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (!id) return window.scrollTo({ top: 0 });
  // Wait a frame so the new page is on screen first.
  requestAnimationFrame(() => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else window.scrollTo({ top: 0 });
  });
}

/** Where an old "#anchor" now lives, e.g. "#waterguard" → "/smart-monitoring#waterguard". */
export function resolveAnchor(hash: string): string | null {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  const page = ANCHOR_PAGES[id];
  if (!page) return null;
  return PAGE_TOP_ANCHORS.has(id) ? page : `${page}#${id}`;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(() => normalise(window.location.pathname));

  function navigate(to: string) {
    const url = new URL(to, window.location.origin);
    const samePage = normalise(url.pathname) === normalise(window.location.pathname);
    window.history.pushState({}, '', url.pathname + url.search + url.hash);
    setPath(normalise(url.pathname));
    if (url.hash) scrollToHash(url.hash);
    else if (!samePage) window.scrollTo({ top: 0 });
  }

  useEffect(() => {
    // Old links such as ithjem.dk/#waterguard → the new page.
    if (normalise(window.location.pathname) === '/' && window.location.hash) {
      const target = resolveAnchor(window.location.hash);
      if (target) {
        const url = new URL(target, window.location.origin);
        window.history.replaceState({}, '', url.pathname + url.hash);
        setPath(normalise(url.pathname));
        if (url.hash) setTimeout(() => scrollToHash(url.hash), 50);
      }
    } else if (window.location.hash) {
      setTimeout(() => scrollToHash(window.location.hash), 50);
    }

    const onPop = () => setPath(normalise(window.location.pathname));
    window.addEventListener('popstate', onPop);

    // Any in-page link like href="#contact" whose section is on another page now.
    const onClick = (e: globalThis.MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest('a');
      const href = a?.getAttribute('href');
      if (!a || !href || !href.startsWith('#') || href === '#') return;
      if (document.getElementById(decodeURIComponent(href.slice(1)))) return; // section is on this page: normal scroll
      const target = resolveAnchor(href);
      if (!target) return;
      e.preventDefault();
      navigate(target);
    };
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', onPop);
      document.removeEventListener('click', onClick);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

/** A link to another page of the site (keeps the page from reloading). */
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
