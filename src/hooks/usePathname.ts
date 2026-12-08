import { useEffect, useState } from 'react';
import { getPathname, normalizePath, subscribeToPath } from '../lib/navigation';

export function usePathname() {
  const [pathname, setPathname] = useState(() => normalizePath(getPathname()));

  useEffect(() => {
    const sync = () => setPathname(normalizePath(getPathname()));
    sync();
    return subscribeToPath(sync);
  }, []);

  return pathname;
}
