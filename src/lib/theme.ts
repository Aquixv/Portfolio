export type AccentKey = 'indigo' | 'emerald' | 'violet' | 'rose' | 'amber' | 'cyan';

export const ACCENTS: Record<
  AccentKey,
  {
    label: string;
    swatch: string;
    glow: string;
    gradientText: string;
    ring: string;
    badge: string;
    dot: string;
    borderHover: string;
    button: string;
  }
> = {
  indigo: {
    label: 'Indigo',
    swatch: 'bg-indigo-500',
    glow: 'from-indigo-500/20 via-sky-500/10 to-transparent',
    gradientText: 'from-indigo-500 via-sky-500 to-indigo-400',
    ring: 'from-indigo-500 via-sky-500 to-violet-500',
    badge: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
    dot: 'bg-indigo-500',
    borderHover: 'hover:border-indigo-500/40',
    button: 'bg-indigo-600 hover:bg-indigo-500 text-white',
  },
  emerald: {
    label: 'Emerald',
    swatch: 'bg-emerald-500',
    glow: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    gradientText: 'from-emerald-500 via-teal-400 to-cyan-400',
    ring: 'from-emerald-500 via-teal-400 to-cyan-500',
    badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    dot: 'bg-emerald-500',
    borderHover: 'hover:border-emerald-500/40',
    button: 'bg-emerald-600 hover:bg-emerald-500 text-white',
  },
  violet: {
    label: 'Violet',
    swatch: 'bg-violet-500',
    glow: 'from-violet-500/20 via-fuchsia-500/10 to-transparent',
    gradientText: 'from-violet-500 via-fuchsia-500 to-pink-400',
    ring: 'from-violet-500 via-fuchsia-500 to-pink-500',
    badge: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20',
    dot: 'bg-violet-500',
    borderHover: 'hover:border-violet-500/40',
    button: 'bg-violet-600 hover:bg-violet-500 text-white',
  },
  rose: {
    label: 'Rose',
    swatch: 'bg-rose-500',
    glow: 'from-rose-500/20 via-orange-500/10 to-transparent',
    gradientText: 'from-rose-500 via-pink-500 to-orange-400',
    ring: 'from-rose-500 via-pink-500 to-amber-500',
    badge: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
    dot: 'bg-rose-500',
    borderHover: 'hover:border-rose-500/40',
    button: 'bg-rose-600 hover:bg-rose-500 text-white',
  },
  amber: {
    label: 'Amber',
    swatch: 'bg-amber-500',
    glow: 'from-amber-500/20 via-orange-500/10 to-transparent',
    gradientText: 'from-amber-500 via-orange-500 to-yellow-400',
    ring: 'from-amber-500 via-orange-500 to-rose-500',
    badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    dot: 'bg-amber-500',
    borderHover: 'hover:border-amber-500/40',
    button: 'bg-amber-600 hover:bg-amber-500 text-white',
  },
  cyan: {
    label: 'Cyan',
    swatch: 'bg-cyan-500',
    glow: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    gradientText: 'from-cyan-400 via-sky-500 to-blue-500',
    ring: 'from-cyan-400 via-sky-500 to-indigo-500',
    badge: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
    dot: 'bg-cyan-500',
    borderHover: 'hover:border-cyan-500/40',
    button: 'bg-cyan-600 hover:bg-cyan-500 text-white',
  },
};

export function getAccent(key?: string | null) {
  return ACCENTS[(key as AccentKey) || 'indigo'] ?? ACCENTS.indigo;
}
