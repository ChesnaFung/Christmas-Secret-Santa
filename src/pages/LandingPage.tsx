import { useState } from 'react';
import { Gift, KeyRound, PlusCircle, Sparkles, TreePine } from 'lucide-react';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { useI18n } from '../i18n/LanguageContext';
import { secretSantaService } from '../services/secretSantaService';

interface LandingPageProps {
  onEnterRoom: (code: string) => void;
}

export function LandingPage({ onEnterRoom }: LandingPageProps) {
  const { t } = useI18n();
  const [tab, setTab] = useState<'create' | 'join'>('create');

  // Create room form
  const [title, setTitle] = useState('');
  const [budget, setBudget] = useState('');
  const [hostPin, setHostPin] = useState('');
  const [creating, setCreating] = useState(false);

  // Join room form
  const [roomCode, setRoomCode] = useState('');
  const [joining, setJoining] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setCreating(true);
    try {
      const room = await secretSantaService.createRoom(title, budget, hostPin);
      onEnterRoom(room.code);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.landing.createFailed);
    } finally {
      setCreating(false);
    }
  };

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setJoining(true);
    try {
      const state = await secretSantaService.getRoomState(roomCode);
      onEnterRoom(state.room.code);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.landing.joinFailed);
    } finally {
      setJoining(false);
    }
  };

  const isCloud = secretSantaService.isCloudMode();

  return (
    <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-4 py-12">
      <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
        <LanguageSwitcher />
      </div>

      {/* Hero */}
      <div className="mb-8 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" />
          {t.landing.badge}
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {t.landing.heroTitle}
        </h1>
        <p className="mt-2.5 max-w-lg text-sm text-slate-300 sm:text-base">
          {t.landing.heroSubtitle}
        </p>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-md rounded-2xl border border-white/15 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-md">
        {/* Tabs */}
        <div className="mb-6 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-950/80 p-1">
          <button
            type="button"
            onClick={() => {
              setTab('create');
              setError(null);
            }}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-medium transition ${
              tab === 'create'
                ? 'bg-emerald-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <PlusCircle className="h-4 w-4" />
            {t.landing.tabCreate}
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('join');
              setError(null);
            }}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-medium transition ${
              tab === 'join'
                ? 'bg-emerald-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <TreePine className="h-4 w-4" />
            {t.landing.tabJoin}
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-rose-500/40 bg-rose-500/15 px-3.5 py-2.5 text-sm text-rose-200">
            {error}
          </div>
        )}

        {tab === 'create' ? (
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                {t.landing.roomTitleLabel}
              </label>
              <input
                type="text"
                required
                maxLength={50}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.landing.roomTitlePlaceholder}
                className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                {t.landing.budgetLabel}
              </label>
              <input
                type="text"
                maxLength={60}
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder={t.landing.budgetPlaceholder}
                className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                <KeyRound className="h-3.5 w-3.5 text-amber-400" />
                {t.landing.hostPinLabel}
              </label>
              <input
                type="password"
                required
                inputMode="numeric"
                pattern="\d{4}"
                maxLength={4}
                value={hostPin}
                onChange={(e) =>
                  setHostPin(e.target.value.replace(/\D/g, '').slice(0, 4))
                }
                placeholder={t.landing.hostPinPlaceholder}
                className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-sm tracking-widest text-white placeholder-slate-500 placeholder:tracking-normal focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={creating}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 py-3 text-sm font-semibold text-white shadow-lg transition hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50"
            >
              <Gift className="h-4 w-4" />
              {creating ? t.landing.creatingBtn : t.landing.createBtn}
            </button>
          </form>
        ) : (
          <form onSubmit={handleJoin} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                {t.landing.roomCodeLabel}
              </label>
              <input
                type="text"
                required
                maxLength={8}
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                placeholder={t.landing.roomCodePlaceholder}
                className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-3 text-center text-lg font-bold tracking-[0.25em] text-amber-300 uppercase placeholder-slate-600 placeholder:text-sm placeholder:tracking-normal focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={joining}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-3 text-sm font-semibold text-slate-950 shadow-lg transition hover:from-amber-400 hover:to-orange-400 disabled:opacity-50"
            >
              <TreePine className="h-4 w-4" />
              {joining ? t.landing.joiningBtn : t.landing.joinBtn}
            </button>
          </form>
        )}
      </div>

      {/* Mode indicator */}
      <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
        <span
          className={`h-2 w-2 rounded-full ${
            isCloud ? 'bg-emerald-400' : 'bg-amber-400'
          }`}
        />
        <span>
          {isCloud ? t.landing.cloudMode : t.landing.localMode}
        </span>
      </div>
    </div>
  );
}
