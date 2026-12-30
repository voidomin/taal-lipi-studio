import React from 'react';
import { LehraTimbre } from '../../audio/lehraEngine';

export interface LehraInstrumentVisual {
  accent: string;
  softBg: string;
  shortTag: string;
}

/**
 * Distinct warm classical accent colors so each Lehra instrument is
 * immediately recognizable while staying harmonious on light & dark surfaces.
 */
export const LEHRA_INSTRUMENT_COLORS: Record<LehraTimbre, LehraInstrumentVisual> = {
  off: {
    accent: '#75695E',
    softBg: 'rgba(117, 105, 94, 0.12)',
    shortTag: 'Off',
  },
  harmonium: {
    accent: '#B83B2A',
    softBg: 'rgba(184, 59, 42, 0.13)',
    shortTag: 'Reed',
  },
  sarangi: {
    accent: '#7C3E82',
    softBg: 'rgba(124, 62, 130, 0.13)',
    shortTag: 'Bowed',
  },
  bansuri: {
    accent: '#237A57',
    softBg: 'rgba(35, 122, 87, 0.13)',
    shortTag: 'Flute',
  },
  santoor: {
    accent: '#1E6F7D',
    softBg: 'rgba(30, 111, 125, 0.13)',
    shortTag: 'Struck',
  },
  sitar: {
    accent: '#C47714',
    softBg: 'rgba(196, 119, 20, 0.14)',
    shortTag: 'Plucked',
  },
};

interface LehraInstrumentIconProps {
  instrument: LehraTimbre;
  className?: string;
}

/**
 * Minimal crisp vector icons tailored for each Hindustani Lehra instrument.
 */
export const LehraInstrumentIcon: React.FC<LehraInstrumentIconProps> = ({
  instrument,
  className = 'w-4 h-4',
}) => {
  switch (instrument) {
    case 'harmonium':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <line x1="3" y1="12.5" x2="21" y2="12.5" />
          <line x1="7" y1="12.5" x2="7" y2="18" />
          <line x1="11" y1="12.5" x2="11" y2="18" />
          <line x1="15" y1="12.5" x2="15" y2="18" />
          <line x1="18" y1="12.5" x2="18" y2="18" />
          <circle cx="8" cy="9.25" r="0.7" fill="currentColor" />
          <circle cx="12" cy="9.25" r="0.7" fill="currentColor" />
          <circle cx="16" cy="9.25" r="0.7" fill="currentColor" />
        </svg>
      );
    case 'sitar':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="7.5" cy="16.5" r="4" />
          <path d="M10.4 13.6L19.5 4.5" />
          <line x1="13" y1="9" x2="15" y2="11" />
          <line x1="15.5" y1="6.5" x2="17.5" y2="8.5" />
          <circle cx="7.5" cy="16.5" r="0.9" fill="currentColor" />
        </svg>
      );
    case 'santoor':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M6.5 8h11l3.5 9H3l3.5-9z" />
          <line x1="6.5" y1="11.5" x2="17.5" y2="11.5" />
          <line x1="5.2" y1="14.2" x2="18.8" y2="14.2" />
          <line x1="7" y1="4.5" x2="11" y2="8" />
          <line x1="17" y1="4.5" x2="13" y2="8" />
        </svg>
      );
    case 'bansuri':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="2.5" y="10" width="19" height="4" rx="2" />
          <circle cx="6.5" cy="12" r="0.85" fill="currentColor" />
          <circle cx="11" cy="12" r="0.7" fill="currentColor" />
          <circle cx="14" cy="12" r="0.7" fill="currentColor" />
          <circle cx="17" cy="12" r="0.7" fill="currentColor" />
        </svg>
      );
    case 'sarangi':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="7" y="4" width="6" height="16" rx="2.5" />
          <path d="M7 11.5c1.5 0.6 4.5 0.6 6 0" />
          <line x1="10" y1="4" x2="10" y2="20" />
          <line x1="16" y1="6.5" x2="20" y2="17.5" />
          <line x1="14.5" y1="12" x2="20.5" y2="12" />
        </svg>
      );
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="8" />
          <line x1="8" y1="8" x2="16" y2="16" />
        </svg>
      );
  }
};
