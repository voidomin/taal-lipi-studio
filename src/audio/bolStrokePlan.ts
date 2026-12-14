import { ALIAS_TO_BOL_ID } from '../core/scripts/bolDictionary';
import { SampleStrokeCategory } from './realSampleBank';

export type StrokeChokeGroup =
  | 'dayan_open'
  | 'dayan_closed'
  | 'bayan_open'
  | 'bayan_closed';

export interface ScheduledStrokeEvent {
  category: SampleStrokeCategory;
  chokeGroup: StrokeChokeGroup;
  delaySec: number;
  gain: number;
}

/**
 * Resolves any single or compound Tabla bol token into its exact sub-slot
 * Dayan/Bayan stroke sequence, timings, choke groups, and relative gains.
 * Shared across live `RiyaazAudioEngine` and offline `wavExporter` so both
 * sound and render identically.
 */
export function resolveBolStrokeEvents(
  rawToken: string,
  slotDuration: number,
  dVol: number,
  bVol: number
): ScheduledStrokeEvent[] {
  const id =
    ALIAS_TO_BOL_ID[rawToken] ??
    ALIAS_TO_BOL_ID[rawToken.toLowerCase()] ??
    rawToken.toLowerCase();

  if (!id || id === 'avagraha') return [];

  if (id === 'tirakita') {
    const step = slotDuration / 4;
    return [
      { category: 'ti', chokeGroup: 'dayan_closed', delaySec: 0, gain: dVol * 0.80 },
      { category: 'ra', chokeGroup: 'dayan_closed', delaySec: step, gain: dVol * 0.74 },
      { category: 'ke', chokeGroup: 'bayan_closed', delaySec: step * 2, gain: bVol * 0.72 },
      { category: 'tta', chokeGroup: 'dayan_closed', delaySec: step * 3, gain: dVol * 0.82 },
    ];
  }

  if (id === 'tirakitataka') {
    const step = slotDuration / 6;
    return [
      { category: 'ti', chokeGroup: 'dayan_closed', delaySec: 0, gain: dVol * 0.78 },
      { category: 'ra', chokeGroup: 'dayan_closed', delaySec: step, gain: dVol * 0.72 },
      { category: 'ke', chokeGroup: 'bayan_closed', delaySec: step * 2, gain: bVol * 0.70 },
      { category: 'tta', chokeGroup: 'dayan_closed', delaySec: step * 3, gain: dVol * 0.80 },
      { category: 'tta', chokeGroup: 'dayan_closed', delaySec: step * 4, gain: dVol * 0.76 },
      { category: 'ke', chokeGroup: 'bayan_closed', delaySec: step * 5, gain: bVol * 0.72 },
    ];
  }

  if (id === 'traka') {
    const flamDelay = Math.min(0.032, slotDuration * 0.16);
    return [
      { category: 'tta', chokeGroup: 'dayan_closed', delaySec: 0, gain: dVol * 0.88 },
      { category: 'ra', chokeGroup: 'dayan_closed', delaySec: flamDelay, gain: dVol * 0.78 },
      { category: 'ke', chokeGroup: 'bayan_closed', delaySec: slotDuration * 0.5, gain: bVol * 0.84 },
    ];
  }

  if (id === 'dhitita') {
    const step = slotDuration / 3;
    return [
      { category: 'ge', chokeGroup: 'bayan_open', delaySec: 0, gain: bVol * 0.94 },
      { category: 'tin', chokeGroup: 'dayan_open', delaySec: 0.004, gain: dVol * 0.90 },
      { category: 'ti', chokeGroup: 'dayan_closed', delaySec: step, gain: dVol * 0.80 },
      { category: 'tta', chokeGroup: 'dayan_closed', delaySec: step * 2, gain: dVol * 0.82 },
    ];
  }

  if (id === 'titita') {
    const step = slotDuration / 3;
    return [
      { category: 'tin', chokeGroup: 'dayan_open', delaySec: 0, gain: dVol * 0.90 },
      { category: 'ti', chokeGroup: 'dayan_closed', delaySec: step, gain: dVol * 0.80 },
      { category: 'tta', chokeGroup: 'dayan_closed', delaySec: step * 2, gain: dVol * 0.82 },
    ];
  }

  if (id === 'diradira') {
    const step = slotDuration / 4;
    return [
      { category: 'ti', chokeGroup: 'dayan_closed', delaySec: 0, gain: dVol * 0.82 },
      { category: 'ra', chokeGroup: 'dayan_closed', delaySec: step, gain: dVol * 0.74 },
      { category: 'ti', chokeGroup: 'dayan_closed', delaySec: step * 2, gain: dVol * 0.80 },
      { category: 'ra', chokeGroup: 'dayan_closed', delaySec: step * 3, gain: dVol * 0.74 },
    ];
  }

  if (id === 'gidataga') {
    const step = slotDuration / 4;
    return [
      { category: 'ge', chokeGroup: 'bayan_open', delaySec: 0, gain: bVol * 0.88 },
      { category: 'tta', chokeGroup: 'dayan_closed', delaySec: step, gain: dVol * 0.78 },
      { category: 'ti', chokeGroup: 'dayan_closed', delaySec: step * 2, gain: dVol * 0.76 },
      { category: 'ga', chokeGroup: 'bayan_open', delaySec: step * 3, gain: bVol * 0.84 },
    ];
  }

  if (id === 'kitataka') {
    const step = slotDuration / 4;
    return [
      { category: 'ke', chokeGroup: 'bayan_closed', delaySec: 0, gain: bVol * 0.74 },
      { category: 'tta', chokeGroup: 'dayan_closed', delaySec: step, gain: dVol * 0.80 },
      { category: 'ti', chokeGroup: 'dayan_closed', delaySec: step * 2, gain: dVol * 0.76 },
      { category: 'ke', chokeGroup: 'bayan_closed', delaySec: step * 3, gain: bVol * 0.72 },
    ];
  }

  if (id === 'dhumkita') {
    const step = slotDuration / 3;
    return [
      { category: 'ge', chokeGroup: 'bayan_open', delaySec: 0, gain: bVol * 0.92 },
      { category: 'tun', chokeGroup: 'dayan_open', delaySec: 0.004, gain: dVol * 0.90 },
      { category: 'ke', chokeGroup: 'bayan_closed', delaySec: step, gain: bVol * 0.74 },
      { category: 'tta', chokeGroup: 'dayan_closed', delaySec: step * 2, gain: dVol * 0.82 },
    ];
  }

  if (id === 'taka') {
    return [
      { category: 'tta', chokeGroup: 'dayan_closed', delaySec: 0, gain: dVol * 0.80 },
      { category: 'ke', chokeGroup: 'bayan_closed', delaySec: slotDuration * 0.5, gain: bVol * 0.74 },
    ];
  }

  if (id === 'tita' || id === 'tete' || id === 'tere') {
    return [
      { category: 'ti', chokeGroup: 'dayan_closed', delaySec: 0, gain: dVol * 0.80 },
      { category: 'tta', chokeGroup: 'dayan_closed', delaySec: slotDuration * 0.5, gain: dVol * 0.78 },
    ];
  }

  if (id === 'dhete' || id === 'dhere') {
    return [
      { category: 'ge', chokeGroup: 'bayan_open', delaySec: 0, gain: bVol * 0.90 },
      { category: 'ti', chokeGroup: 'dayan_closed', delaySec: 0.004, gain: dVol * 0.82 },
      { category: 'tta', chokeGroup: 'dayan_closed', delaySec: slotDuration * 0.5, gain: dVol * 0.84 },
    ];
  }

  if (id === 'dhage') {
    return [
      { category: 'ge', chokeGroup: 'bayan_open', delaySec: 0, gain: bVol * 0.92 },
      { category: 'na', chokeGroup: 'dayan_open', delaySec: 0.004, gain: dVol * 0.90 },
      { category: 'ge', chokeGroup: 'bayan_open', delaySec: slotDuration * 0.5, gain: bVol * 0.84 },
    ];
  }

  if (id === 'dhati') {
    return [
      { category: 'ge', chokeGroup: 'bayan_open', delaySec: 0, gain: bVol * 0.92 },
      { category: 'na', chokeGroup: 'dayan_open', delaySec: 0.004, gain: dVol * 0.90 },
      { category: 'ti', chokeGroup: 'dayan_closed', delaySec: slotDuration * 0.5, gain: dVol * 0.82 },
    ];
  }

  if (id === 'take') {
    return [
      { category: 'ta', chokeGroup: 'dayan_open', delaySec: 0, gain: dVol * 0.92 },
      { category: 'ke', chokeGroup: 'bayan_closed', delaySec: slotDuration * 0.5, gain: bVol * 0.78 },
    ];
  }

  if (id === 'tage') {
    return [
      { category: 'ta', chokeGroup: 'dayan_open', delaySec: 0, gain: dVol * 0.92 },
      { category: 'ge', chokeGroup: 'bayan_open', delaySec: slotDuration * 0.5, gain: bVol * 0.88 },
    ];
  }

  if (id === 'tati') {
    return [
      { category: 'ta', chokeGroup: 'dayan_open', delaySec: 0, gain: dVol * 0.90 },
      { category: 'ti', chokeGroup: 'dayan_closed', delaySec: slotDuration * 0.5, gain: dVol * 0.82 },
    ];
  }

  if (id === 'nadha') {
    return [
      { category: 'na', chokeGroup: 'dayan_open', delaySec: 0, gain: dVol * 0.90 },
      { category: 'ge', chokeGroup: 'bayan_open', delaySec: slotDuration * 0.5, gain: bVol * 0.94 },
      { category: 'na', chokeGroup: 'dayan_open', delaySec: slotDuration * 0.5 + 0.0045, gain: dVol * 0.92 },
    ];
  }

  if (id === 'nata') {
    return [
      { category: 'na', chokeGroup: 'dayan_open', delaySec: 0, gain: dVol * 0.88 },
      { category: 'ta', chokeGroup: 'dayan_open', delaySec: slotDuration * 0.5, gain: dVol * 0.92 },
    ];
  }

  if (id === 'dhinna') {
    return [
      { category: 'ge', chokeGroup: 'bayan_open', delaySec: 0, gain: bVol * 0.94 },
      { category: 'tin', chokeGroup: 'dayan_open', delaySec: 0.004, gain: dVol * 0.90 },
      { category: 'na', chokeGroup: 'dayan_open', delaySec: slotDuration * 0.5, gain: dVol * 0.86 },
    ];
  }

  if (id === 'tinna') {
    return [
      { category: 'tin', chokeGroup: 'dayan_open', delaySec: 0, gain: dVol * 0.90 },
      { category: 'na', chokeGroup: 'dayan_open', delaySec: slotDuration * 0.5, gain: dVol * 0.86 },
    ];
  }

  if (id === 'tunna') {
    return [
      { category: 'tun', chokeGroup: 'dayan_open', delaySec: 0, gain: dVol * 0.92 },
      { category: 'na', chokeGroup: 'dayan_open', delaySec: slotDuration * 0.5, gain: dVol * 0.88 },
    ];
  }

  if (id === 'gena' || id === 'gina' || id === 'naga') {
    if (id === 'naga') {
      return [
        { category: 'na', chokeGroup: 'dayan_open', delaySec: 0, gain: dVol * 0.88 },
        { category: 'ga', chokeGroup: 'bayan_open', delaySec: slotDuration * 0.5, gain: bVol * 0.88 },
      ];
    }
    return [
      { category: 'ge', chokeGroup: 'bayan_open', delaySec: 0, gain: bVol * 0.90 },
      { category: 'na', chokeGroup: 'dayan_open', delaySec: slotDuration * 0.5, gain: dVol * 0.88 },
    ];
  }

  if (id === 'kena' || id === 'kina' || id === 'naka') {
    if (id === 'naka') {
      return [
        { category: 'na', chokeGroup: 'dayan_open', delaySec: 0, gain: dVol * 0.88 },
        { category: 'ke', chokeGroup: 'bayan_closed', delaySec: slotDuration * 0.5, gain: bVol * 0.76 },
      ];
    }
    return [
      { category: 'ke', chokeGroup: 'bayan_closed', delaySec: 0, gain: bVol * 0.78 },
      { category: 'na', chokeGroup: 'dayan_open', delaySec: slotDuration * 0.5, gain: dVol * 0.90 },
    ];
  }

  if (id === 'gheghe') {
    return [
      { category: 'ge', chokeGroup: 'bayan_open', delaySec: 0, gain: bVol * 0.92 },
      { category: 'ga', chokeGroup: 'bayan_open', delaySec: slotDuration * 0.5, gain: bVol * 0.88 },
    ];
  }

  if (id === 'keke') {
    return [
      { category: 'ke', chokeGroup: 'bayan_closed', delaySec: 0, gain: bVol * 0.78 },
      { category: 'ke', chokeGroup: 'bayan_closed', delaySec: slotDuration * 0.5, gain: bVol * 0.74 },
    ];
  }

  if (id === 'gadigana') {
    const step = slotDuration / 4;
    return [
      { category: 'ga', chokeGroup: 'bayan_open', delaySec: 0, gain: bVol * 0.86 },
      { category: 'tin', chokeGroup: 'dayan_open', delaySec: step, gain: dVol * 0.84 },
      { category: 'ge', chokeGroup: 'bayan_open', delaySec: step * 2, gain: bVol * 0.84 },
      { category: 'na', chokeGroup: 'dayan_open', delaySec: step * 3, gain: dVol * 0.90 },
    ];
  }

  if (id === 'katikana') {
    const step = slotDuration / 4;
    return [
      { category: 'ke', chokeGroup: 'bayan_closed', delaySec: 0, gain: bVol * 0.76 },
      { category: 'ti', chokeGroup: 'dayan_closed', delaySec: step, gain: dVol * 0.78 },
      { category: 'ke', chokeGroup: 'bayan_closed', delaySec: step * 2, gain: bVol * 0.74 },
      { category: 'na', chokeGroup: 'dayan_open', delaySec: step * 3, gain: dVol * 0.88 },
    ];
  }

  if (id === 'kda') {
    return [
      { category: 'kat', chokeGroup: 'bayan_closed', delaySec: 0, gain: bVol * 0.78 },
      { category: 'ge', chokeGroup: 'bayan_open', delaySec: 0.024, gain: bVol * 0.92 },
      { category: 'na', chokeGroup: 'dayan_open', delaySec: 0.028, gain: dVol * 0.92 },
    ];
  }

  switch (id) {
    case 'dha':
      return [
        { category: 'ge', chokeGroup: 'bayan_open', delaySec: 0, gain: bVol * 0.96 },
        { category: 'na', chokeGroup: 'dayan_open', delaySec: 0.0045, gain: dVol * 0.94 },
      ];
    case 'dhin':
    case 'dhi':
      return [
        { category: 'ge', chokeGroup: 'bayan_open', delaySec: 0, gain: bVol * 0.95 },
        { category: 'tin', chokeGroup: 'dayan_open', delaySec: 0.0045, gain: dVol * 0.94 },
      ];
    case 'dhum':
      return [
        { category: 'ge', chokeGroup: 'bayan_open', delaySec: 0, gain: bVol * 0.98 },
        { category: 'tun', chokeGroup: 'dayan_open', delaySec: 0.004, gain: dVol * 0.94 },
      ];
    case 'dhet':
      return [
        { category: 'ge', chokeGroup: 'bayan_open', delaySec: 0, gain: bVol * 0.94 },
        { category: 'tta', chokeGroup: 'dayan_closed', delaySec: 0.003, gain: dVol * 0.90 },
      ];
    case 'na':
      return [{ category: 'na', chokeGroup: 'dayan_open', delaySec: 0, gain: dVol * 0.94 }];
    case 'ta':
      return [{ category: 'ta', chokeGroup: 'dayan_open', delaySec: 0, gain: dVol * 0.94 }];
    case 'tin':
    case 'din':
    case 'di':
      return [{ category: 'tin', chokeGroup: 'dayan_open', delaySec: 0, gain: dVol * 0.92 }];
    case 'tun':
      return [{ category: 'tun', chokeGroup: 'dayan_open', delaySec: 0, gain: dVol * 0.94 }];
    case 'ge':
    case 'gi':
      return [{ category: 'ge', chokeGroup: 'bayan_open', delaySec: 0, gain: bVol * 0.94 }];
    case 'ga':
      return [{ category: 'ga', chokeGroup: 'bayan_open', delaySec: 0, gain: bVol * 0.92 }];
    case 'ke':
    case 'ka':
    case 'ki':
      return [{ category: 'ke', chokeGroup: 'bayan_closed', delaySec: 0, gain: bVol * 0.80 }];
    case 'kat':
      return [{ category: 'kat', chokeGroup: 'bayan_closed', delaySec: 0, gain: bVol * 0.88 }];
    case 'ra':
      return [{ category: 'ra', chokeGroup: 'dayan_closed', delaySec: 0, gain: dVol * 0.76 }];
    case 'tta':
      return [{ category: 'tta', chokeGroup: 'dayan_closed', delaySec: 0, gain: dVol * 0.82 }];
    case 'ti':
    case 'te':
    default:
      return [{ category: 'ti', chokeGroup: 'dayan_closed', delaySec: 0, gain: dVol * 0.80 }];
  }
}
