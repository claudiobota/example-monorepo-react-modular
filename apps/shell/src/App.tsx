import React, { Suspense } from 'react';
import { getRegion } from '@repo/config';
import { useRegion } from '@repo/hooks';
import type { RegionId } from '@repo/config';

const LazyAPACApp = React.lazy(() => import('@repo/apac-app').then((m) => ({ default: m.default })));
const LazyCHApp = React.lazy(() => import('@repo/ch-app').then((m) => ({ default: m.default })));

const defaultFallback = <div style={{ padding: 24, textAlign: 'center' }}>Loading…</div>;

function RegionLoader({
  region,
  fallback = defaultFallback,
}: {
  region: RegionId;
  fallback?: React.ReactNode;
}) {
  const LazyApp = region === 'ch' ? LazyCHApp : LazyAPACApp;
  return (
    <Suspense fallback={fallback}>
      <LazyApp />
    </Suspense>
  );
}

export default function App() {
  const [region, setRegion] = useRegion();
  const effectiveRegion = typeof region !== 'undefined' ? region : getRegion();

  return (
    <>
      {import.meta.env.DEV && (
        <div style={{ padding: 8, background: '#eee', display: 'flex', gap: 8, alignItems: 'center' }}>
          <span>Region:</span>
          <button type="button" onClick={() => setRegion('apac')} disabled={effectiveRegion === 'apac'}>
            APAC
          </button>
          <button type="button" onClick={() => setRegion('ch')} disabled={effectiveRegion === 'ch'}>
            CH
          </button>
        </div>
      )}
      <RegionLoader region={effectiveRegion} />
    </>
  );
}
