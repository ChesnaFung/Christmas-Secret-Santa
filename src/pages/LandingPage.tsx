import { useState } from 'react';
import { Gift, KeyRound, PlusCircle, Sparkles, TreePine } from 'lucide-react';
import { secretSantaService } from '../services/secretSantaService';

interface LandingPageProps {
  onEnterRoom: (code: string) => void;
}

export function LandingPage({ onEnterRoom }: LandingPageProps) {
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
      setError(err instanceof Error ? err.message : '建立房間失敗');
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
      setError(err instanceof Error ? err.message : '無法進入房間');
    } finally {
      setJoining(false);
    }
  };

  const isCloud = secretSantaService.isCloudMode();

  return (
    <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-4 py-12">
      {/* Hero */}
      <div className="mb-8 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" />
          Secret Santa · 聖誕交換禮物
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          掛上願望，抽個神秘聖誕老人 🎄
        </h1>
        <p className="mt-2.5 max-w-lg text-sm text-slate-300 sm:text-base">
          每人揀一個裝飾掛上聖誕樹並寫低願望；集齊後由房主鎖房抽籤，只有抽中你嘅人先會睇到你想要咩！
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
            開新房間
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
            輸入代碼入房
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
                活動 / 房間名稱 *
              </label>
              <input
                type="text"
                required
                maxLength={50}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="例如：2026 聖誕交換禮物 Party"
                className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                禮物預算 / 備註（選填）
              </label>
              <input
                type="text"
                maxLength={60}
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="例如：HK$200 - $300，12月24日交換"
                className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                <KeyRound className="h-3.5 w-3.5 text-amber-400" />
                房主 4 位管理 PIN *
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
                placeholder="例如：1225（用嚟鎖房同開始抽籤）"
                className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-sm tracking-widest text-white placeholder-slate-500 placeholder:tracking-normal focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={creating}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 py-3 text-sm font-semibold text-white shadow-lg transition hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50"
            >
              <Gift className="h-4 w-4" />
              {creating ? '建立緊房間...' : '建立聖誕樹房間'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleJoin} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                6 位房間代碼 *
              </label>
              <input
                type="text"
                required
                maxLength={8}
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                placeholder="例如：XMAS26"
                className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-3 text-center text-lg font-bold tracking-[0.25em] text-amber-300 uppercase placeholder-slate-600 placeholder:text-sm placeholder:tracking-normal focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={joining}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-3 text-sm font-semibold text-slate-950 shadow-lg transition hover:from-amber-400 hover:to-orange-400 disabled:opacity-50"
            >
              <TreePine className="h-4 w-4" />
              {joining ? '搵緊房間...' : '進入聖誕樹房間'}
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
          {isCloud
            ? '雲端同步模式 (Supabase)'
            : '本機 Demo 模式 (LocalStorage · 設定 .env 即轉雲端)'}
        </span>
      </div>
    </div>
  );
}
