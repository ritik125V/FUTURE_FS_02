'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';

interface ArtStyleBadgeProps {
  styleName: 'Madhubani' | 'Warli' | 'Kalamkari' | 'Gond' | 'Tanjore';
}

export const ArtStyleBadge: React.FC<ArtStyleBadgeProps> = ({ styleName }) => {
  const { modernTheme } = useTheme();

  // Traditional badge styling details
  const tradColors = {
    Madhubani: 'border-amber-600/30 bg-amber-500/10 text-amber-800',
    Warli: 'border-red-800/30 bg-red-800/10 text-red-900',
    Kalamkari: 'border-orange-800/30 bg-orange-800/10 text-orange-900',
    Gond: 'border-emerald-800/30 bg-emerald-800/10 text-emerald-900',
    Tanjore: 'border-yellow-600/30 bg-yellow-500/10 text-yellow-800 shadow-[0_0_10px_rgba(201,151,27,0.1)]',
  };

  // Modern badge styling details
  const modernColors = {
    Madhubani: 'border-neutral-200 bg-neutral-50 text-neutral-800',
    Warli: 'border-neutral-200 bg-neutral-50 text-neutral-800',
    Kalamkari: 'border-neutral-200 bg-neutral-50 text-neutral-800',
    Gond: 'border-neutral-200 bg-neutral-50 text-neutral-800',
    Tanjore: 'border-neutral-200 bg-neutral-50 text-neutral-800',
  };

  const badgeStyle = modernTheme ? modernColors[styleName] : tradColors[styleName];

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium tracking-widest uppercase border transition-all duration-500 ${badgeStyle}`}
    >
      {styleName}
    </span>
  );
};
export default ArtStyleBadge;
