import { motion } from 'framer-motion';
import { useReducedMotion } from '@/src/hooks/useReducedMotion';

export type MascotMood = 'happy' | 'thinking' | 'celebrating' | 'encouraging' | 'sleeping';

export interface AgroBotMascotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
}

export function AgroBotMascot({
  mood = 'happy',
  size = 88,
  className = '',
}: AgroBotMascotProps) {
  const reduced = useReducedMotion();

  const eyeColor =
    mood === 'celebrating'
      ? '#FDE047'
      : mood === 'encouraging'
        ? '#38BDF8'
        : mood === 'thinking'
          ? '#FBBF24'
          : '#34D399';

  return (
    <motion.div
      className={`inline-flex shrink-0 items-center justify-center ${className}`}
      animate={
        reduced
          ? undefined
          : mood === 'celebrating'
            ? { y: [0, -6, 0] }
            : { y: [0, -2, 0] }
      }
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Antenna */}
        <line x1="60" y1="12" x2="60" y2="26" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
        <circle cx="60" cy="10" r="6" fill={mood === 'celebrating' ? '#F59E0B' : '#22C55E'} />

        {/* Ears / Bolts */}
        <rect x="16" y="46" width="10" height="22" rx="4" fill="#F59E0B" />
        <rect x="94" y="46" width="10" height="22" rx="4" fill="#F59E0B" />

        {/* Head */}
        <rect
          x="24"
          y="26"
          width="72"
          height="60"
          rx="18"
          className="fill-emerald-600 dark:fill-emerald-700"
          stroke="#15803D"
          strokeWidth="3"
        />

        {/* Visor */}
        <rect x="33" y="37" width="54" height="30" rx="10" fill="#0F172A" />

        {/* Eyes */}
        {mood === 'sleeping' ? (
          <>
            <path d="M42 52 Q47 56 52 52" stroke={eyeColor} strokeWidth="3" strokeLinecap="round" />
            <path d="M68 52 Q73 56 78 52" stroke={eyeColor} strokeWidth="3" strokeLinecap="round" />
          </>
        ) : mood === 'celebrating' ? (
          <>
            <path d="M42 54 L47 47 L52 54" stroke={eyeColor} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M68 54 L73 47 L78 54" stroke={eyeColor} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : (
          <>
            <circle cx="47" cy="52" r="5" fill={eyeColor} />
            <circle cx="73" cy="52" r="5" fill={eyeColor} />
          </>
        )}

        {/* Mouth */}
        {mood === 'thinking' ? (
          <line x1="50" y1="75" x2="70" y2="75" stroke="#DCFCE7" strokeWidth="3" strokeLinecap="round" />
        ) : mood === 'encouraging' ? (
          <path d="M48 74 Q60 80 72 74" stroke="#DCFCE7" strokeWidth="3" strokeLinecap="round" />
        ) : (
          <path d="M46 73 Q60 83 74 73" stroke="#DCFCE7" strokeWidth="3.5" strokeLinecap="round" />
        )}

        {/* Collar & Torso */}
        <rect x="38" y="88" width="44" height="20" rx="8" className="fill-slate-700 dark:fill-slate-600" />
        <circle cx="60" cy="98" r="5" fill="#F59E0B" />
      </svg>
    </motion.div>
  );
}
