/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import {useEffect, Suspense} from 'react';
import {usePathname, useSearchParams} from 'next/navigation';

function Tracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (process.env.NODE_ENV === 'development') return;

    if (typeof window !== 'undefined' && (window as any).ym) {
      const url = `${pathname}${searchParams.toString() ? `?\${searchParams.toString()}` : ''}`;

      (window as any).ym(113520263, 'hit', url);
    }
  }, [pathname, searchParams]);

  return null;
}

export default function MetrikaTracker() {
  return (
    <Suspense fallback={null}>
      <Tracker />
    </Suspense>
  );
}
