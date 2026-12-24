import { useEffect, useState } from 'react';

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', check);
    window.addEventListener('orientationchange', check);
    return () => {
      window.removeEventListener('resize', check);
      window.removeEventListener('orientationchange', check);
    };
  }, []);

  return isMobile;
}

export function useViewport(): { width: number; height: number; aspect: number; isPortrait: boolean; isSmallScreen: boolean } {
  const getState = () => {
    if (typeof window === 'undefined') {
      return { width: 1280, height: 720, aspect: 16 / 9, isPortrait: false, isSmallScreen: false };
    }
    const width = window.innerWidth;
    const height = window.innerHeight || 1;
    const aspect = width / height;
    return {
      width,
      height,
      aspect,
      isPortrait: aspect < 0.9,
      isSmallScreen: width < 640,
    };
  };

  const [vp, setVp] = useState(getState);

  useEffect(() => {
    const check = () => setVp(getState());
    window.addEventListener('resize', check);
    window.addEventListener('orientationchange', check);
    return () => {
      window.removeEventListener('resize', check);
      window.removeEventListener('orientationchange', check);
    };
  }, []);

  return vp;
}

export function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}
