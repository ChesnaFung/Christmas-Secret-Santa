import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  Check,
  Copy,
  Crown,
  Eye,
  Gift,
  Lock,
  Pencil,
  RefreshCw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { ChristmasTree } from '../components/ChristmasTree';
import { GiftRevealCard } from '../components/GiftRevealCard';
import { OrnamentIcon } from '../components/OrnamentIcon';
import { getOrnamentOption, ORNAMENT_OPTIONS } from '../constants/ornaments';
import { secretSantaService } from '../services/secretSantaService';
import type { AssignmentResult, OrnamentId, RoomState } from '../types';

interface RoomPageProps {
  roomCode: string;
  onBackHome: () => void;
}

type CollectingTab = 'join' | 'edit' | 'host';

export function RoomPage({ roomCode, onBackHome }: RoomPageProps) {
  const [roomState, setRoomState] = useState<RoomState | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Collecting-phase tabs
  const [activeTab, setActiveTab] = useState<CollectingTab>('join');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Join form
  const [joinName, setJoinName] = useState('');
  const [joinOrnament, setJoinOrnament] = useState<OrnamentId>('bauble-red');
  const [joinWish, setJoinWish] = useState('');
  const [joinPin, setJoinPin] = useState('');
  const [submittingJoin, setSubmittingJoin] = useState(false);

  // Edit wish form
  const [editName, setEditName] = useState('');
  const [editPin, setEditPin] = useState('');
  const [editLoaded, setEditLoaded] = useState(false);
  const [editOrnament, setEditOrnament] = useState<OrnamentId>('bauble-red');
  const [editWish, setEditWish] = useState('');
  const [submittingEdit, setSubmittingEdit] = useState(false);

  // Host panel
  const [hostPin, setHostPin] = useState('');
  const [submittingHost, setSubmittingHost] = useState(false);

  // Reveal assignment (drawn phase)
  const [revealName, setRevealName] = useState('');
  const [revealPin, setRevealPin] = useState('');
  const [submittingReveal, setSubmittingReveal] = useState(false);
  const [assignment, setAssignment] = useState<AssignmentResult | null>(null);

  const fetchRoom = useCallback(async () => {
    try {
      setLoadError(null);
      const data = await secretSantaService.getRoomState(roomCode);
      setRoomState(data);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : '載入房間失敗');
    } finally {
      setLoading(false);
    }
  }, [roomCode]);

  useEffect(() => {
    void fetchRoom();
  }, [fetchRoom]);

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}/?room=${roomCode}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setFeedback({ type: 'error', text: `請手動複製連結：${shareUrl}` });
    }
  };

  const handleJoinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmittingJoin(true);
    try {
      await secretSantaService.joinRoom(
        roomCode,
        joinName,
        joinOrnament,
        joinWish,
        joinPin,
      );
      setFeedback({
        type: 'success',
        text: `已將 ${joinName.trim()} 嘅願望掛上聖誕樹！記得記低你嘅 4 位 PIN。`,
      });
      setJoinName('');
      setJoinWish('');
      setJoinPin('');
      await fetchRoom();
      void confetti({ particleCount: 45, spread: 55, origin: { y: 0.7 } });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : '提交失敗',
      });
    } finally {
      setSubmittingJoin(false);
    }
  };

  const handleLoadMyWish = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmittingEdit(true);
    try {
      const data = await secretSantaService.getMyWish(
        roomCode,
        editName,
        editPin,
      );
      setEditOrnament(data.ornament);
      setEditWish(data.wish);
      setEditLoaded(true);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : '驗證失敗',
      });
    } finally {
      setSubmittingEdit(false);
    }
  };

  const handleSaveMyWish = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmittingEdit(true);
    try {
      await secretSantaService.updateMyWish(
        roomCode,
        editName,
        editPin,
        editOrnament,
        editWish,
      );
      setFeedback({ type: 'success', text: '已更新你嘅願望同裝飾！' });
      setEditLoaded(false);
      setEditPin('');
      await fetchRoom();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : '更新失敗',
      });
    } finally {
      setSubmittingEdit(false);
    }
  };

  const handleRemoveParticipant = async (participantId: string, name: string) => {
    if (!hostPin) {
      setFeedback({ type: 'error', text: '請先輸入房主 4 位 PIN' });
      return;
    }
    setFeedback(null);
    setSubmittingHost(true);
    try {
      await secretSantaService.removeParticipant(
        roomCode,
        hostPin,
        participantId,
      );
      setFeedback({ type: 'success', text: `已移除 ${name}` });
      await fetchRoom();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : '移除失敗',
      });
    } finally {
      setSubmittingHost(false);
    }
  };

  const handleDraw = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmittingHost(true);
    try {
      await secretSantaService.drawRoom(roomCode, hostPin);
      setHostPin('');
      await fetchRoom();
      void confetti({
        particleCount: 110,
        spread: 80,
        origin: { y: 0.6 },
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : '抽籤失敗',
      });
    } finally {
      setSubmittingHost(false);
    }
  };

  const handleReveal = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmittingReveal(true);
    try {
      const res = await secretSantaService.getMyAssignment(
        roomCode,
        revealName,
        revealPin,
      );
      setAssignment(res);
      setRevealPin('');
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : '查看結果失敗',
      });
    } finally {
      setSubmittingReveal(false);
    }
  };

  if (loading) {
    return (
      <div className="relative z-10 flex min-h-screen items-center justify-center text-slate-300">
        載入緊聖誕樹房間... 🎄
      </div>
    );
  }

  if (loadError || !roomState) {
    return (
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <div className="max-w-sm rounded-2xl border border-rose-500/30 bg-slate-900/90 p-6">
          <p className="text-base font-semibold text-rose-200">
            {loadError ?? '搵唔到呢個房間'}
          </p>
          <button
            type="button"
            onClick={onBackHome}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4" />
            返回首頁
          </button>
        </div>
      </div>
    );
  }

  const { room, participants } = roomState;
  const isDrawn = room.status === 'drawn';

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-4 py-6 sm:py-8">
      {/* Top Bar */}
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-900/75 px-4 py-3.5 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
            title="返回首頁"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg font-bold text-white sm:text-xl">
                {room.title}
              </h1>
              <span className="rounded-lg bg-amber-500/20 px-2 py-0.5 font-mono text-xs font-semibold text-amber-300 ring-1 ring-amber-400/30">
                #{room.code}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  isDrawn
                    ? 'bg-rose-500/20 text-rose-200 ring-1 ring-rose-400/30'
                    : 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/30'
                }`}
              >
                {isDrawn ? (
                  <>
                    <Lock className="h-3 w-3" /> 已抽籤鎖房
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3 w-3" /> 收集願望中
                  </>
                )}
              </span>
            </div>
            {room.budget && (
              <p className="mt-0.5 text-xs text-slate-400">
                預算／備註：{room.budget}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void fetchRoom()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
            title="重新整理樹上參加者"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            刷新
          </button>
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow transition hover:bg-emerald-500"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" /> 已複製連結
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" /> 複製邀請連結
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Christmas Tree */}
        <section className="rounded-2xl border border-white/10 bg-slate-900/65 p-5 backdrop-blur-md lg:col-span-6">
          <ChristmasTree participants={participants} status={room.status} />
        </section>

        {/* Right: Actions / Reveal */}
        <section className="rounded-2xl border border-white/10 bg-slate-900/80 p-5 shadow-xl backdrop-blur-md lg:col-span-6">
          {feedback && (
            <div
              className={`mb-4 rounded-xl border px-3.5 py-2.5 text-sm ${
                feedback.type === 'success'
                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
                  : 'border-rose-500/40 bg-rose-500/15 text-rose-200'
              }`}
            >
              {feedback.text}
            </div>
          )}

          {!isDrawn ? (
            <>
              {/* Collecting Phase Tabs */}
              <div className="mb-5 grid grid-cols-3 gap-1.5 rounded-xl bg-slate-950/80 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('join');
                    setFeedback(null);
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium transition sm:text-sm ${
                    activeTab === 'join'
                      ? 'bg-emerald-600 text-white shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Gift className="h-3.5 w-3.5" />
                  掛上願望
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('edit');
                    setFeedback(null);
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium transition sm:text-sm ${
                    activeTab === 'edit'
                      ? 'bg-emerald-600 text-white shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Pencil className="h-3.5 w-3.5" />
                  修改願望
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('host');
                    setFeedback(null);
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium transition sm:text-sm ${
                    activeTab === 'host'
                      ? 'bg-amber-500 text-slate-950 shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Crown className="h-3.5 w-3.5" />
                  房主抽籤
                </button>
              </div>

              {/* Tab 1: Join */}
              {activeTab === 'join' && (
                <form onSubmit={handleJoinSubmit} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      你的名稱 *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={24}
                      value={joinName}
                      onChange={(e) => setJoinName(e.target.value)}
                      placeholder="例如：Chesna"
                      className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      揀一個聖誕樹裝飾 *
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {ORNAMENT_OPTIONS.map((opt) => {
                        const selected = joinOrnament === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setJoinOrnament(opt.id)}
                            style={
                              selected
                                ? {
                                    boxShadow: `0 0 18px ${opt.accentColor}38`,
                                  }
                                : undefined
                            }
                            className={`group relative flex flex-col items-center rounded-xl border px-1.5 py-2.5 text-xs transition ${
                              selected
                                ? 'border-amber-400/90 bg-gradient-to-b from-amber-500/20 to-amber-500/5 text-amber-200'
                                : 'border-white/10 bg-slate-950/65 text-slate-300 hover:border-white/25 hover:bg-white/5'
                            }`}
                          >
                            {selected && (
                              <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-slate-950">
                                <Check className="h-2.5 w-2.5 stroke-[3]" />
                              </span>
                            )}
                            <OrnamentIcon
                              id={opt.id}
                              className="h-9 w-9 drop-shadow-md transition-transform duration-200 group-hover:scale-110"
                            />
                            <span className="mt-1.5 text-[11px] font-medium">
                              {opt.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      禮物願望描述 *（會匿名顯示喺聖誕樹上）
                    </label>
                    <textarea
                      required
                      rows={3}
                      maxLength={300}
                      value={joinWish}
                      onChange={(e) => setJoinWish(e.target.value)}
                      placeholder="寫低你想要嘅禮物類型、喜好或者唔想要咩（例如：想要香薰蠟燭／實用文具，唔好食物）"
                      className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      自訂 4 位個人 PIN *（抽籤後用嚟睇結果）
                    </label>
                    <input
                      type="password"
                      required
                      inputMode="numeric"
                      pattern="\d{4}"
                      maxLength={4}
                      value={joinPin}
                      onChange={(e) =>
                        setJoinPin(e.target.value.replace(/\D/g, '').slice(0, 4))
                      }
                      placeholder="4 位數字，例如：0815"
                      className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-sm tracking-widest text-white placeholder-slate-500 placeholder:tracking-normal focus:border-emerald-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submittingJoin}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 py-3 text-sm font-semibold text-white shadow-lg transition hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50"
                  >
                    <Gift className="h-4 w-4" />
                    {submittingJoin ? '掛緊上樹...' : '提交並掛上聖誕樹'}
                  </button>
                </form>
              )}

              {/* Tab 2: Edit My Wish */}
              {activeTab === 'edit' && (
                <div>
                  {!editLoaded ? (
                    <form onSubmit={handleLoadMyWish} className="space-y-4">
                      <p className="text-xs text-slate-400">
                        輸入你之前填嘅名同 4 位 PIN，就可以修改願望或轉裝飾品。
                      </p>
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-slate-300">
                          你的名稱
                        </label>
                        <input
                          type="text"
                          required
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          placeholder="例如：Chesna"
                          className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-slate-300">
                          你的 4 位 PIN
                        </label>
                        <input
                          type="password"
                          required
                          inputMode="numeric"
                          pattern="\d{4}"
                          maxLength={4}
                          value={editPin}
                          onChange={(e) =>
                            setEditPin(
                              e.target.value.replace(/\D/g, '').slice(0, 4),
                            )
                          }
                          placeholder="4 位數字"
                          className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-sm tracking-widest text-white placeholder-slate-500 placeholder:tracking-normal focus:border-emerald-400 focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={submittingEdit}
                        className="w-full rounded-xl bg-white/10 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20 disabled:opacity-50"
                      >
                        {submittingEdit ? '驗證中...' : '載入我的願望'}
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleSaveMyWish} className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-amber-200">
                          修改 {editName} 的願望
                        </span>
                        <button
                          type="button"
                          onClick={() => setEditLoaded(false)}
                          className="text-xs text-slate-400 hover:text-slate-200"
                        >
                          取消
                        </button>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        {ORNAMENT_OPTIONS.map((opt) => {
                          const selected = editOrnament === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setEditOrnament(opt.id)}
                              style={
                                selected
                                  ? {
                                      boxShadow: `0 0 18px ${opt.accentColor}38`,
                                    }
                                  : undefined
                              }
                              className={`group relative flex flex-col items-center rounded-xl border px-1.5 py-2.5 text-xs transition ${
                                selected
                                  ? 'border-amber-400/90 bg-gradient-to-b from-amber-500/20 to-amber-500/5 text-amber-200'
                                  : 'border-white/10 bg-slate-950/65 text-slate-300 hover:border-white/25 hover:bg-white/5'
                              }`}
                            >
                              {selected && (
                                <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-slate-950">
                                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                                </span>
                              )}
                              <OrnamentIcon
                                id={opt.id}
                                className="h-9 w-9 drop-shadow-md transition-transform duration-200 group-hover:scale-110"
                              />
                              <span className="mt-1.5 text-[11px] font-medium">
                                {opt.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      <textarea
                        required
                        rows={3}
                        maxLength={300}
                        value={editWish}
                        onChange={(e) => setEditWish(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={submittingEdit}
                        className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-50"
                      >
                        {submittingEdit ? '儲存中...' : '儲存修改'}
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* Tab 3: Host Controls */}
              {activeTab === 'host' && (
                <div className="space-y-5">
                  <form onSubmit={handleDraw} className="space-y-4">
                    <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 p-3.5 text-xs text-amber-100">
                      <p className="font-semibold text-amber-300">
                        ⚠️ 抽籤前請確認所有人已上樹
                      </p>
                      <p className="mt-1 text-amber-100/80">
                        一旦開始抽籤，房間會即時鎖定，唔可以再加入或修改願望。
                      </p>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-300">
                        房主 4 位管理 PIN
                      </label>
                      <input
                        type="password"
                        required
                        inputMode="numeric"
                        pattern="\d{4}"
                        maxLength={4}
                        value={hostPin}
                        onChange={(e) =>
                          setHostPin(
                            e.target.value.replace(/\D/g, '').slice(0, 4),
                          )
                        }
                        placeholder="輸入開房時設定嘅 4 位 PIN"
                        className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-sm tracking-widest text-white placeholder-slate-500 placeholder:tracking-normal focus:border-amber-400 focus:outline-none"
                      />
                    </div>

                    {participants.length === 2 && (
                      <p className="text-xs text-amber-300">
                        提示：目前只有 2 個人，抽籤會互相抽中對方（建議至少 3 人先更神秘）。
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submittingHost || participants.length < 2}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-3 text-sm font-semibold text-slate-950 shadow-lg transition hover:from-amber-400 hover:to-orange-400 disabled:opacity-50"
                    >
                      <Lock className="h-4 w-4" />
                      {submittingHost
                        ? '抽籤中...'
                        : `鎖定房間並開始抽籤 (${participants.length} 人)`}
                    </button>
                  </form>

                  {/* Optional participant management */}
                  {participants.length > 0 && (
                    <div className="border-t border-white/10 pt-4">
                      <p className="mb-2 text-xs font-medium text-slate-400">
                        管理參加者（需先喺上面輸入房主 PIN）
                      </p>
                      <div className="max-h-44 space-y-1.5 overflow-y-auto pr-1">
                        {participants.map((p) => (
                          <div
                            key={p.id}
                            className="flex items-center justify-between rounded-lg bg-slate-950/70 px-3 py-1.5 text-xs"
                          >
                            <span className="flex items-center gap-2 text-slate-200">
                              <OrnamentIcon
                                id={p.ornament}
                                className="h-5 w-5 shrink-0"
                              />
                              <span>{p.name}</span>
                            </span>
                            <button
                              type="button"
                              disabled={submittingHost}
                              onClick={() =>
                                void handleRemoveParticipant(p.id, p.name)
                              }
                              className="rounded p-1 text-slate-400 hover:bg-rose-500/20 hover:text-rose-300"
                              title={`移除 ${p.name}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          ) : (
            /* Drawn Phase: Reveal Secret Santa Assignment */
            <div className="space-y-5">
              <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4">
                <h2 className="flex items-center gap-2 text-base font-bold text-emerald-200">
                  <Sparkles className="h-4 w-4 text-amber-300" />
                  已經完成 Secret Santa 抽籤！
                </h2>
                <p className="mt-1 text-xs text-slate-300">
                  揀返你自己個名同輸入 4 位個人 PIN，睇下你要買禮物俾邊個。記住保密！🤫
                </p>
              </div>

              {!assignment ? (
                <form onSubmit={handleReveal} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      你係邊個？
                    </label>
                    <select
                      required
                      value={revealName}
                      onChange={(e) => setRevealName(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    >
                      <option value="">-- 請選擇你的名稱 --</option>
                      {participants.map((p) => (
                        <option key={p.id} value={p.name}>
                          {getOrnamentOption(p.ornament).emoji} {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      你的 4 位個人 PIN
                    </label>
                    <input
                      type="password"
                      required
                      inputMode="numeric"
                      pattern="\d{4}"
                      maxLength={4}
                      value={revealPin}
                      onChange={(e) =>
                        setRevealPin(
                          e.target.value.replace(/\D/g, '').slice(0, 4),
                        )
                      }
                      placeholder="4 位數字"
                      className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-sm tracking-widest text-white placeholder-slate-500 placeholder:tracking-normal focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submittingReveal}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 py-3 text-sm font-semibold text-white shadow-lg transition hover:from-rose-400 hover:to-amber-400 disabled:opacity-50"
                  >
                    <Eye className="h-4 w-4" />
                    {submittingReveal ? '解鎖中...' : '拆開我的抽籤結果'}
                  </button>
                </form>
              ) : (
                <GiftRevealCard
                  assignment={assignment}
                  onHide={() => setAssignment(null)}
                />
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
