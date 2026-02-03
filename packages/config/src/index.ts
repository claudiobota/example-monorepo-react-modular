export type RegionId = 'apac' | 'ch';

const REGION_ENV =
  typeof import.meta !== 'undefined'
    ? (import.meta as unknown as { env?: { VITE_REGION?: string } }).env?.VITE_REGION
    : undefined;

export function getRegion(): RegionId {
  if (typeof window !== 'undefined' && (window as unknown as { __REGION__?: string }).__REGION__) {
    const r = (window as unknown as { __REGION__: string }).__REGION__;
    if (r === 'apac' || r === 'ch') return r;
  }
  if (REGION_ENV === 'apac' || REGION_ENV === 'ch') return REGION_ENV;
  return 'apac';
}

export function setRegion(region: RegionId): void {
  if (typeof window !== 'undefined') {
    (window as unknown as { __REGION__: RegionId }).__REGION__ = region;
  }
}
