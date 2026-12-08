export const NAVIGATION_EVENT = 'voltix:navigation';

export function getPathname() {
  return window.location.pathname;
}

export function getProjectIdFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  return match?.[1] ?? null;
}

export function normalizePath(pathname: string) {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function navigate(path: string) {
  const target = normalizePath(path.split('#')[0] || '/');
  const hash = path.includes('#') ? path.slice(path.indexOf('#')) : '';

  if (normalizePath(getPathname()) !== target) {
    window.history.pushState({}, '', `${target}${hash}`);
  } else if (hash) {
    window.history.replaceState({}, '', `${target}${hash}`);
  }

  window.dispatchEvent(new Event(NAVIGATION_EVENT));
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export { absoluteAssetUrl, absoluteUrl, SITE_URL } from './site';

export function isHomePath(pathname: string) {
  return normalizePath(pathname) === '/';
}

export function navigateHome() {
  const pathname = normalizePath(getPathname());

  if (isHomePath(pathname)) {
    if (window.location.hash) {
      window.history.replaceState({}, '', '/');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
    return;
  }

  navigate('/#hero');
}

export function navigateToProjects() {
  navigate('/about#projects');
}

export function subscribeToPath(callback: () => void) {
  const handler = () => callback();
  window.addEventListener('popstate', handler);
  window.addEventListener(NAVIGATION_EVENT, handler);
  return () => {
    window.removeEventListener('popstate', handler);
    window.removeEventListener(NAVIGATION_EVENT, handler);
  };
}
