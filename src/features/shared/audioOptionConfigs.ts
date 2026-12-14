import { LehraTimbre } from '../../audio/lehraEngine';
import { TanpuraSpeed, TanpuraTuning } from '../../audio/tanpuraDrone';
import { StudioTranslations } from '../../core/i18n/i18n';

/**
 * Shared option definitions so TaalRoom, RiyaazBottomBar, and VocalRiyaazStage
 * stay automatically synchronized when instruments or tunings are added.
 */
export function getLehraTimbreOptions(
  t: StudioTranslations
): Array<{ id: LehraTimbre; label: string }> {
  return [
    { id: 'off', label: t.lehraOff },
    { id: 'harmonium', label: t.lehraHarmonium },
    { id: 'sarangi', label: t.lehraSarangi },
    { id: 'bansuri', label: t.lehraBansuri },
    { id: 'santoor', label: t.lehraSantoor },
    { id: 'sitar', label: t.lehraSitar },
  ];
}

export const TANPURA_TUNING_OPTIONS: Array<{
  id: TanpuraTuning;
  shortLabel: string;
  intervalLabel: string;
}> = [
  { id: 'PA', shortLabel: 'Pa–Sa', intervalLabel: 'Pa – Sa' },
  { id: 'MA', shortLabel: 'Ma–Sa', intervalLabel: 'Ma – Sa' },
  { id: 'NI', shortLabel: 'Ni–Sa', intervalLabel: 'Ni – Sa' },
  { id: 'SA', shortLabel: 'Sa–Sa', intervalLabel: 'Sa – Sa' },
];

export const TANPURA_SPEED_OPTIONS: Array<{
  id: TanpuraSpeed;
  label: string;
}> = [
  { id: 'slow', label: 'Slow' },
  { id: 'medium', label: 'Med' },
  { id: 'fast', label: 'Fast' },
];
