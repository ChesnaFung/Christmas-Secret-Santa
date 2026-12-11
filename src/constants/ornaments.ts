import { getTranslations, type Language } from '../i18n/translations';
import type { OrnamentId, OrnamentOption } from '../types';

export const ORNAMENT_OPTIONS: OrnamentOption[] = [
  { id: 'bauble-red', label: '紅波波', emoji: '🔴', accentColor: '#dc2626' },
  { id: 'bauble-gold', label: '金波波', emoji: '🟡', accentColor: '#eab308' },
  { id: 'star', label: '閃亮星星', emoji: '⭐', accentColor: '#f59e0b' },
  { id: 'gingerbread', label: '薑餅人', emoji: '🍪', accentColor: '#b45309' },
  { id: 'candy-cane', label: '拐杖糖', emoji: '🍬', accentColor: '#ef4444' },
  { id: 'bell', label: '聖誕鈴鐺', emoji: '🔔', accentColor: '#fbbf24' },
  { id: 'snowflake', label: '冰晶雪花', emoji: '❄️', accentColor: '#38bdf8' },
  { id: 'gift-box', label: '小禮物盒', emoji: '🎁', accentColor: '#ec4899' },
];

export function getOrnamentOption(
  id: OrnamentId | string,
  lang?: Language,
): OrnamentOption {
  const option =
    ORNAMENT_OPTIONS.find((item) => item.id === id) ?? ORNAMENT_OPTIONS[0];
  const label = getTranslations(lang).ornaments[option.id] ?? option.label;
  return { ...option, label };
}
