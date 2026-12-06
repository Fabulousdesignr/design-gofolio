import { useSyncExternalStore } from 'react';

export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      if (typeof window === 'undefined') return () => {};
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    () => (typeof window === 'undefined' ? false : window.matchMedia(query).matches),
    () => false,
  );
}

// Desktop-class pointer: a mouse or trackpad, not touch.
export const FINE_POINTER = '(hover: hover) and (pointer: fine)';
export const DESKTOP = '(min-width: 768px)';
// The floating composition needs a landscape-sized canvas; tablets in
// portrait get the mobile collage.
export const GALLERY_WIDE = '(min-width: 1024px)';
