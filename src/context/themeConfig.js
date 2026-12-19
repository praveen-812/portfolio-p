import { createContext, useContext } from 'react';

export const GRADIENT_THEMES = [
  {
    id: 'cosmic-nebula',
    name: 'Cosmic Nebula',
    emoji: '🌌',
    swatch: 'linear-gradient(135deg, #7c3aed 0%, #2563eb 50%, #06b6d4 100%)',
    vars: {
      '--galaxy-bg': '#03040c',
      '--galaxy-surface': '#090b1a',
      '--galaxy-primary': '#a855f7',
      '--galaxy-secondary': '#38bdf8',
      '--galaxy-accent': '#67e8f9',
      '--galaxy-starlight': '#fde68a',
      '--galaxy-orb-1': 'rgba(139, 92, 246, 0.28)',
      '--galaxy-orb-2': 'rgba(56, 189, 248, 0.22)',
      '--galaxy-orb-3': 'rgba(236, 72, 153, 0.16)',
      '--galaxy-gradient-text':
        'linear-gradient(135deg, #f8fafc 0%, #c4b5fd 32%, #67e8f9 68%, #a855f7 100%)',
      '--galaxy-button-gradient':
        'linear-gradient(90deg, #7c3aed 0%, #2563eb 52%, #06b6d4 100%)',
      '--galaxy-glow': 'rgba(139, 92, 246, 0.48)',
      '--galaxy-border-accent': 'rgba(103, 232, 249, 0.45)',
      '--galaxy-bg-radial':
        'radial-gradient(ellipse at 18% 20%, rgba(124, 58, 237, 0.32) 0%, transparent 55%), radial-gradient(ellipse at 82% 76%, rgba(6, 182, 212, 0.24) 0%, transparent 52%), radial-gradient(ellipse at 50% 45%, #070a1c 0%, #03040c 100%)',
    },
  },
  {
    id: 'aurora-emerald',
    name: 'Aurora Emerald',
    emoji: '🟢',
    swatch: 'linear-gradient(135deg, #10b981 0%, #0d9488 50%, #38bdf8 100%)',
    vars: {
      '--galaxy-bg': '#020b09',
      '--galaxy-surface': '#061513',
      '--galaxy-primary': '#10b981',
      '--galaxy-secondary': '#2dd4bf',
      '--galaxy-accent': '#5eead4',
      '--galaxy-starlight': '#fef08a',
      '--galaxy-orb-1': 'rgba(16, 185, 129, 0.28)',
      '--galaxy-orb-2': 'rgba(56, 189, 248, 0.22)',
      '--galaxy-orb-3': 'rgba(45, 212, 191, 0.18)',
      '--galaxy-gradient-text':
        'linear-gradient(135deg, #f8fafc 0%, #6ee7b7 34%, #2dd4bf 68%, #38bdf8 100%)',
      '--galaxy-button-gradient':
        'linear-gradient(90deg, #059669 0%, #0d9488 52%, #0284c7 100%)',
      '--galaxy-glow': 'rgba(16, 185, 129, 0.45)',
      '--galaxy-border-accent': 'rgba(94, 234, 212, 0.45)',
      '--galaxy-bg-radial':
        'radial-gradient(ellipse at 20% 22%, rgba(16, 185, 129, 0.3) 0%, transparent 55%), radial-gradient(ellipse at 82% 76%, rgba(56, 189, 248, 0.22) 0%, transparent 52%), radial-gradient(ellipse at 50% 48%, #041513 0%, #020b09 100%)',
    },
  },
  {
    id: 'solar-flare',
    name: 'Solar Sunset',
    emoji: '🔥',
    swatch: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 52%, #ec4899 100%)',
    vars: {
      '--galaxy-bg': '#0c0508',
      '--galaxy-surface': '#170a10',
      '--galaxy-primary': '#f97316',
      '--galaxy-secondary': '#fbbf24',
      '--galaxy-accent': '#fda4af',
      '--galaxy-starlight': '#fef08a',
      '--galaxy-orb-1': 'rgba(249, 115, 22, 0.28)',
      '--galaxy-orb-2': 'rgba(236, 72, 153, 0.24)',
      '--galaxy-orb-3': 'rgba(251, 191, 36, 0.18)',
      '--galaxy-gradient-text':
        'linear-gradient(135deg, #fffbeb 0%, #fde047 30%, #fb923c 65%, #f472b6 100%)',
      '--galaxy-button-gradient':
        'linear-gradient(90deg, #f59e0b 0%, #ea580c 50%, #db2777 100%)',
      '--galaxy-glow': 'rgba(249, 115, 22, 0.48)',
      '--galaxy-border-accent': 'rgba(251, 191, 36, 0.45)',
      '--galaxy-bg-radial':
        'radial-gradient(ellipse at 20% 20%, rgba(234, 88, 12, 0.3) 0%, transparent 56%), radial-gradient(ellipse at 82% 76%, rgba(219, 39, 119, 0.25) 0%, transparent 54%), radial-gradient(ellipse at 50% 48%, #160910 0%, #0c0508 100%)',
    },
  },
  {
    id: 'cyber-magenta',
    name: 'Cyber Neon',
    emoji: '⚡',
    swatch: 'linear-gradient(135deg, #ec4899 0%, #a855f7 52%, #6366f1 100%)',
    vars: {
      '--galaxy-bg': '#08030f',
      '--galaxy-surface': '#120822',
      '--galaxy-primary': '#ec4899',
      '--galaxy-secondary': '#c084fc',
      '--galaxy-accent': '#f472b6',
      '--galaxy-starlight': '#fde68a',
      '--galaxy-orb-1': 'rgba(236, 72, 153, 0.3)',
      '--galaxy-orb-2': 'rgba(168, 85, 247, 0.24)',
      '--galaxy-orb-3': 'rgba(99, 102, 241, 0.2)',
      '--galaxy-gradient-text':
        'linear-gradient(135deg, #ffffff 0%, #f9a8d4 32%, #d8b4fe 66%, #818cf8 100%)',
      '--galaxy-button-gradient':
        'linear-gradient(90deg, #db2777 0%, #9333ea 52%, #4f46e5 100%)',
      '--galaxy-glow': 'rgba(236, 72, 153, 0.5)',
      '--galaxy-border-accent': 'rgba(244, 114, 182, 0.45)',
      '--galaxy-bg-radial':
        'radial-gradient(ellipse at 22% 20%, rgba(236, 72, 153, 0.32) 0%, transparent 56%), radial-gradient(ellipse at 80% 78%, rgba(99, 102, 241, 0.26) 0%, transparent 52%), radial-gradient(ellipse at 50% 48%, #130824 0%, #08030f 100%)',
    },
  },
  {
    id: 'ocean-prism',
    name: 'Oceanic Prism',
    emoji: '🌊',
    swatch: 'linear-gradient(135deg, #2563eb 0%, #06b6d4 52%, #34d399 100%)',
    vars: {
      '--galaxy-bg': '#020712',
      '--galaxy-surface': '#071126',
      '--galaxy-primary': '#3b82f6',
      '--galaxy-secondary': '#22d3ee',
      '--galaxy-accent': '#34d399',
      '--galaxy-starlight': '#bae6fd',
      '--galaxy-orb-1': 'rgba(37, 99, 235, 0.32)',
      '--galaxy-orb-2': 'rgba(6, 182, 212, 0.26)',
      '--galaxy-orb-3': 'rgba(52, 211, 153, 0.16)',
      '--galaxy-gradient-text':
        'linear-gradient(135deg, #f8fafc 0%, #93c5fd 32%, #22d3ee 66%, #34d399 100%)',
      '--galaxy-button-gradient':
        'linear-gradient(90deg, #2563eb 0%, #0891b2 52%, #10b981 100%)',
      '--galaxy-glow': 'rgba(34, 211, 238, 0.45)',
      '--galaxy-border-accent': 'rgba(56, 189, 248, 0.48)',
      '--galaxy-bg-radial':
        'radial-gradient(ellipse at 18% 20%, rgba(37, 99, 235, 0.34) 0%, transparent 56%), radial-gradient(ellipse at 82% 76%, rgba(6, 182, 212, 0.26) 0%, transparent 54%), radial-gradient(ellipse at 50% 48%, #071329 0%, #020712 100%)',
    },
  },
  {
    id: 'crimson-eclipse',
    name: 'Crimson Eclipse',
    emoji: '🪐',
    swatch: 'linear-gradient(135deg, #ef4444 0%, #db2777 52%, #7c3aed 100%)',
    vars: {
      '--galaxy-bg': '#0b0308',
      '--galaxy-surface': '#170712',
      '--galaxy-primary': '#f43f5e',
      '--galaxy-secondary': '#a855f7',
      '--galaxy-accent': '#fb7185',
      '--galaxy-starlight': '#fde68a',
      '--galaxy-orb-1': 'rgba(244, 63, 94, 0.3)',
      '--galaxy-orb-2': 'rgba(124, 58, 237, 0.24)',
      '--galaxy-orb-3': 'rgba(251, 113, 133, 0.16)',
      '--galaxy-gradient-text':
        'linear-gradient(135deg, #fff1f2 0%, #fda4af 34%, #e879f9 68%, #a855f7 100%)',
      '--galaxy-button-gradient':
        'linear-gradient(90deg, #e11d48 0%, #be185d 50%, #7c3aed 100%)',
      '--galaxy-glow': 'rgba(244, 63, 94, 0.48)',
      '--galaxy-border-accent': 'rgba(251, 113, 133, 0.45)',
      '--galaxy-bg-radial':
        'radial-gradient(ellipse at 20% 22%, rgba(225, 29, 72, 0.3) 0%, transparent 56%), radial-gradient(ellipse at 82% 76%, rgba(124, 58, 237, 0.25) 0%, transparent 54%), radial-gradient(ellipse at 50% 48%, #160713 0%, #0b0308 100%)',
    },
  },
];

export const ThemeContext = createContext(null);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}
