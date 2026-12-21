import { MotionConfig } from 'framer-motion';
import { useEffect } from 'react';
import { useMotionPaused } from './hooks/useMotionPaused';
import { usePathname } from './hooks/usePathname';
import { SiteMetadata } from './components/layout/SiteMetadata';
import { getProjectIdFromPath, navigate, normalizePath } from './lib/navigation';
import { HomePage } from './pages/HomePage';
import { AcademyPage } from './pages/AcademyPage';
import { LegalPage } from './pages/LegalPage';
import { CareersPage } from './pages/CareersPage';
import { SuppliersPage } from './pages/SuppliersPage';
import { AboutPage } from './pages/AboutPage';
import { FloatingActions } from './components/layout/FloatingActions';
import { ProjectPage } from './pages/ProjectPage';

function RedirectToAboutProjects() {
  useEffect(() => {
    navigate('/about#projects');
  }, []);

  return null;
}

function AppRoutes({ pathname }: { pathname: string }) {
  const projectId = getProjectIdFromPath(pathname);

  if (projectId) {
    return <ProjectPage id={projectId} />;
  }

  switch (pathname) {
    case '/careers':
      return <CareersPage />;
    case '/suppliers':
      return <SuppliersPage />;
    case '/about':
      return <AboutPage />;
    case '/projects':
      return <RedirectToAboutProjects />;
    case '/academy':
    case '/standard':
      return <AcademyPage />;
    case '/legal':
    case '/terms':
      return <LegalPage />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  const pathname = usePathname();
  const motionPaused = useMotionPaused();

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest('a');
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return;

      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('/') || href.startsWith('//')) return;

      event.preventDefault();
      navigate(href);

      const hash = href.includes('#') ? href.split('#')[1] : '';
      if (hash) {
        window.setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    };

    document.addEventListener('click', onDocumentClick);
    return () => document.removeEventListener('click', onDocumentClick);
  }, []);

  return (
    <MotionConfig reducedMotion={motionPaused ? 'always' : 'user'}>
      <SiteMetadata />
      <AppRoutes pathname={normalizePath(pathname)} />
      <FloatingActions />
    </MotionConfig>
  );
}
