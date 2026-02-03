import { useSyncExternalStore } from 'react';
import { getRegion, setRegion, type RegionId } from '@repo/config';

function subscribe(cb: () => void): () => void {
  window.addEventListener('regionchange', cb);
  return () => window.removeEventListener('regionchange', cb);
}

function getSnapshot(): RegionId {
  return getRegion();
}

export function useRegion(): [RegionId, (region: RegionId) => void] {
  const region = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return [region, (r: RegionId) => {
    setRegion(r);
    window.dispatchEvent(new Event('regionchange'));
  }];
}
