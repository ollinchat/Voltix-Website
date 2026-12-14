import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { useState } from 'react';
import { useI18n } from '../../i18n';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { usePathname } from '../../hooks/usePathname';
import { LanguageToggle } from '../ui/LanguageToggle';
import { isHomePath, navigate, navigateHome, normalizePath } from '../../lib/navigation';
import { Logo } from '../ui/Logo';

const HOME_SECTION_IDS = ['about', 'flagship', 'academy', 'team', 'contact'];

type NavItem =
  | { key: string; label: string; kind: 'home' }
  | { key: string; label: string; kind: 'route'; path: string }
  | { key: string; label: string; kind: 'section'; id: string }
  | { key: string; label: string; kind: 'contact' };

export function Header() {
  const { t, isRtl } = useI18n();
  const pathname = usePathname();
  const normalizedPath = normalizePath(pathname);
  const onHomePage = isHomePath(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useScrollSpy(HOME_SECTION_IDS);
  const { scrollY } = useScroll();
  const headerBg = useTransform(scrollY, [0, 80], ['rgba(255,255,255,0)', 'rgba(255,255,255,0.95)']);
  const headerBorder = useTransform(
    scrollY,
    [0, 80],
    ['rgba(26,45,74,0)', 'rgba(26,45,74,0.1)'],
  );

  useMotionValueEvent(scrollY, 'change', (value) => {
    setScrolled(value > 48);
  });

  /** Light nav chrome while sitting over the bright Home hero */
  const onHero = onHomePage && !scrolled && !menuOpen;

  const navItems: NavItem[] = [
    { key: 'home', label: t.nav.home, kind: 'home' },
    { key: 'about', label: t.nav.about, kind: 'route', path: '/about' },
    { key: 'academy', label: t.nav.academy, kind: 'route', path: '/academy' },
    { key: 'team', label: t.nav.team, kind: 'section', id: 'team' },
    { key: 'contact', label: t.nav.contact, kind: 'contact' },
  ];

  const navType = isRtl
    ? 'text-[13px] font-medium leading-snug tracking-normal lg:text-[14px]'
    : 'text-[13px] font-medium leading-snug tracking-[0.02em] lg:text-[14px]';

  const actionType = isRtl
    ? 'header-action text-[13px] font-semibold leading-snug tracking-normal lg:text-[14px]'
    : 'header-action text-[13px] font-semibold leading-snug tracking-[0.02em] lg:text-[14px]';

  const isActive = (item: NavItem) => {
    if (item.kind === 'home') {
      return onHomePage && (activeId === 'about' || activeId === 'hero' || !activeId);
    }
    if (item.kind === 'contact') {
      return onHomePage && activeId === 'contact';
    }
    if (item.kind === 'section') {
      return onHomePage && activeId === item.id;
    }
    if (item.path === '/about') {
      return normalizedPath === '/about' || normalizedPath.startsWith('/projects/');
    }
    return normalizedPath === item.path;
  };

  const goHomeAbout = () => {
    setMenuOpen(false);
    if (onHomePage) {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState({}, '', '/#about');
      return;
    }
    navigate('/#about');
  };

  const goToContact = () => {
    setMenuOpen(false);
    if (onHomePage) {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState({}, '', '/#contact');
      return;
    }
    navigate('/#contact');
  };

  const goToSection = (id: string) => {
    setMenuOpen(false);
    if (onHomePage) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState({}, '', `/#${id}`);
      return;
    }
    navigate(`/#${id}`);
  };

  const goToRoute = (path: string) => {
    setMenuOpen(false);
    navigate(path);
  };

  const goHome = () => {
    setMenuOpen(false);
    navigateHome();
  };

  const onNavClick = (item: NavItem) => {
    if (item.kind === 'home') {
      goHomeAbout();
      return;
    }
    if (item.kind === 'contact') {
      goToContact();
      return;
    }
    if (item.kind === 'section') {
      goToSection(item.id);
      return;
    }
    goToRoute(item.path);
  };

  return (
    <motion.header
      style={{ backgroundColor: headerBg, borderBottomColor: headerBorder }}
      className="site-header fixed inset-x-0 top-0 z-50 border-b border-transparent backdrop-blur-md"
    >
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-6 md:px-12 lg:px-20">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            goHome();
          }}
          className="focus-ring flex shrink-0 items-center"
          aria-label="Home"
        >
          <Logo size="nav" className={onHero ? 'brightness-110 drop-shadow-[0_1px_10px_rgba(0,0,0,0.45)]' : ''} />
        </a>

        <nav
          className="hidden items-center gap-6 xl:flex lg:gap-8"
          aria-label="Main navigation"
        >
          {navItems.map((item) => {
            const active = isActive(item);

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onNavClick(item)}
                className={`focus-ring relative py-2 ${navType} transition-colors ${
                  onHero
                    ? active
                      ? 'text-white'
                      : 'text-slate-100 hover:text-white'
                    : active
                      ? 'text-voltix-600'
                      : 'text-voltix-500 hover:text-voltix-800'
                }`}
              >
                {item.label}
                {active && (
                  <motion.div
                    layoutId="nav-indicator"
                    className={`absolute inset-x-0 -bottom-px h-px ${onHero ? 'bg-white' : 'bg-voltix-600'}`}
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageToggle variant={onHero ? 'onHero' : 'default'} />
          <button
            type="button"
            onClick={() => goToRoute('/suppliers')}
            className={`focus-ring hidden rounded-md px-4 py-2 transition-all sm:inline-block ${actionType} ${
              onHero
                ? 'border border-white/70 bg-transparent text-white hover:border-white hover:bg-white/15'
                : 'border border-voltix-600 bg-transparent text-voltix-600 hover:border-voltix-hover hover:bg-voltix-600 hover:text-white'
            }`}
          >
            {t.nav.suppliers}
          </button>
          <button
            type="button"
            onClick={() => goToRoute('/careers')}
            className={`focus-ring rounded-md px-4 py-2 transition-all ${actionType} ${
              onHero
                ? 'border border-white bg-white text-[#002147] hover:bg-slate-100'
                : 'border border-voltix-600 bg-voltix-600 text-white hover:border-voltix-hover hover:bg-voltix-hover'
            }`}
          >
            {t.nav.careers}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="focus-ring flex flex-col gap-1.5 p-2 xl:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span
              className={`block h-px w-6 transition-transform ${onHero ? 'bg-white' : 'bg-voltix-600'} ${
                menuOpen ? 'translate-y-[7px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-px w-6 transition-opacity ${onHero ? 'bg-white' : 'bg-voltix-600'} ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-px w-6 transition-transform ${onHero ? 'bg-white' : 'bg-voltix-600'} ${
                menuOpen ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      <motion.nav
        initial={false}
        animate={{ height: menuOpen ? 'auto' : 0, opacity: menuOpen ? 1 : 0 }}
        className="overflow-hidden border-t border-voltix-200 bg-white xl:hidden"
      >
        <div className="flex flex-col px-6 py-4">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => onNavClick(item)}
              className={`focus-ring border-b border-voltix-100 py-4 text-start text-voltix-600 hover:text-voltix-900 ${navType}`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => goToRoute('/suppliers')}
            className={`focus-ring mt-4 rounded-md border border-voltix-600 bg-transparent px-4 py-2 text-voltix-600 ${actionType}`}
          >
            {t.nav.suppliers}
          </button>
          <button
            type="button"
            onClick={() => goToRoute('/careers')}
            className={`focus-ring mt-3 rounded-md border border-voltix-600 bg-voltix-600 px-4 py-2 text-white ${actionType}`}
          >
            {t.nav.careers}
          </button>
        </div>
      </motion.nav>
    </motion.header>
  );
}
