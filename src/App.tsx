import { useEffect, useState } from 'react';
import { SnowfallBackground } from './components/SnowfallBackground';
import { LanguageProvider } from './i18n/LanguageContext';
import { LandingPage } from './pages/LandingPage';
import { RoomPage } from './pages/RoomPage';

function getRoomCodeFromUrl(): string | null {
  const params = new URLSearchParams(window.location.search);
  const code = params.get('room');
  return code ? code.trim().toUpperCase() : null;
}

export function App() {
  const [roomCode, setRoomCode] = useState<string | null>(() =>
    getRoomCodeFromUrl(),
  );

  useEffect(() => {
    const onPopState = () => {
      setRoomCode(getRoomCodeFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const enterRoom = (code: string) => {
    const normalized = code.trim().toUpperCase();
    const url = new URL(window.location.href);
    url.searchParams.set('room', normalized);
    window.history.pushState({}, '', url.toString());
    setRoomCode(normalized);
  };

  const backHome = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete('room');
    window.history.pushState({}, '', url.toString());
    setRoomCode(null);
  };

  return (
    <LanguageProvider>
      <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-slate-950 via-emerald-950/35 to-slate-950">
        <SnowfallBackground />
        {roomCode ? (
          <RoomPage roomCode={roomCode} onBackHome={backHome} />
        ) : (
          <LandingPage onEnterRoom={enterRoom} />
        )}
      </div>
    </LanguageProvider>
  );
}

export default App;
