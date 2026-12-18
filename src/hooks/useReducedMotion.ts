import { useReducedMotion as useFramerReducedMotion } from 'framer-motion';
import { useAppStore } from '@/src/store/useAppStore';

export function useReducedMotion(): boolean {
  const userPref = useAppStore((s) => s.reducedMotion);
  const systemPref = useFramerReducedMotion();
  if (userPref === 'on') return true;
  if (userPref === 'off') return false;
  return Boolean(systemPref);
}
