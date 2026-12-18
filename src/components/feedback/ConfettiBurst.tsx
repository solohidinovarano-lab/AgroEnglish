import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/src/hooks/useReducedMotion';

const COLORS = ['#16A34A', '#F59E0B', '#2563EB', '#7C3AED', '#22C55E'];

export function ConfettiBurst({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active || reduced) return;
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 2200);
    return () => clearTimeout(timer);
  }, [active, reduced]);

  if (!visible || reduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {Array.from({ length: 24 }, (_, i) => {
        const left = (i * 4.1 + (i % 3) * 2) % 98;
        const delay = (i % 6) * 0.08;
        const color = COLORS[i % COLORS.length];
        return (
          <span
            key={i}
            style={{
              left: `${left}%`,
              top: '-16px',
              backgroundColor: color,
              animationDelay: `${delay}s`,
            }}
            className="absolute h-3 w-2 rounded-xs animate-bounce opacity-90"
          />
        );
      })}
    </div>
  );
}
