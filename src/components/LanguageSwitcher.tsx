import { ChevronDown, Languages } from 'lucide-react';
import { useI18n } from '../i18n/LanguageContext';
import type { Language } from '../i18n/translations';

const LANGUAGE_OPTIONS: { value: Language; label: string }[] = [
  { value: 'zh-HK', label: '繁中 (香港)' },
  { value: 'zh-TW', label: '繁中 (台灣)' },
  { value: 'zh-CN', label: '简体中文' },
  { value: 'en', label: 'English' },
];

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { language, setLanguage } = useI18n();

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <Languages className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-emerald-300" />
      <select
        aria-label="Language"
        value={language}
        onChange={(e) => setLanguage(e.target.value as Language)}
        className="appearance-none rounded-xl border border-white/15 bg-slate-900/85 py-1.5 pl-8 pr-7 text-xs font-medium text-slate-100 shadow-sm backdrop-blur-md transition hover:border-white/30 focus:border-emerald-400 focus:outline-none"
      >
        {LANGUAGE_OPTIONS.map((opt) => (
          <option
            key={opt.value}
            value={opt.value}
            className="bg-slate-900 text-slate-100"
          >
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-slate-400" />
    </div>
  );
}
