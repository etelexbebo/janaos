import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SnowCanvas from '@/components/SnowCanvas';
import OSWindow from '@/components/OSWindow';
import DesktopIcons from '@/components/DesktopIcons';
import { Taskbar } from '@/components/Taskbar';
import { BootScreen, LoginScreen, UnlockAlert } from '@/components/BootLogin';
import NotesApp from '@/components/apps/NotesApp';
import WhatsAppApp from '@/components/apps/WhatsAppApp';
import MusicApp from '@/components/apps/MusicApp';
import FolderApp from '@/components/apps/FolderApp';
import CorridorApp from '@/components/apps/CorridorApp';
import { useJanaState, initialOpenApps, type OpenApps } from '@/lib/useJanaState';
import { sfx } from '@/lib/sfx';
import {
  DEV_DONE_LABEL,
  DEV_RESET_LABEL,
  FLAG_LABELS,
  TOAST_FLAG_DONE,
  UNLOCK_GLOW_TITLE,
  UNLOCK_TOAST,
  WINDOW_TITLES,
  type AppId,
  type FlagKey,
} from '@/data/janaos';

const WINDOW_SIZES: Record<AppId, { width: number; height: number }> = {
  notes: { width: 480, height: 420 },
  whatsapp: { width: 420, height: 520 },
  music: { width: 420, height: 460 },
  folder: { width: 500, height: 420 },
  corridor: { width: 460, height: 380 },
};

export default function App() {
  const {
    state,
    doneCount,
    allDone,
    completeFlag,
    setLoggedIn,
    setBooted,
    setFolderUnlocked,
    setGameCompleted,
    reset,
  } = useJanaState();

  const [openApps, setOpenApps] = useState<OpenApps>(initialOpenApps);
  const [zOrder, setZOrder] = useState<AppId[]>([]);
  const [activeApp, setActiveApp] = useState<AppId | null>(null);
  const [showAlert, setShowAlert] = useState(false);
  const [muted, setMuted] = useState(sfx.isMuted());
  const [toasts, setToasts] = useState<{ id: number; text: string }[]>([]);
  const [glow, setGlow] = useState(false);
  const prevAllDone = useRef(allDone);
  const toastId = useRef(0);
  const devMode = new URLSearchParams(window.location.search).get('dev') === '1';

  const pushToast = useCallback((text: string) => {
    const id = ++toastId.current;
    setToasts((t) => [...t.slice(-3), { id, text }]);
    sfx.play('chime');
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 5000);
  }, []);

  // Fire unlock glow + sound when all 4 flags complete
  useEffect(() => {
    if (allDone && !prevAllDone.current) {
      sfx.play('unlock');
      setGlow(true);
      pushToast(UNLOCK_TOAST);
      setTimeout(() => setGlow(false), 2500);
    }
    prevAllDone.current = allDone;
  }, [allDone, pushToast]);

  // Toast on each newly completed flag, then record it in persisted state
  const completeFlagWithToast = useCallback(
    (key: FlagKey) => {
      const was = state.flags[key];
      completeFlag(key);
      if (!was) pushToast(TOAST_FLAG_DONE(FLAG_LABELS[key]));
    },
    [state.flags, completeFlag, pushToast]
  );

  const openApp = useCallback(
    (id: AppId) => {
      if (id === 'corridor' && !allDone) {
        setShowAlert(true);
        return;
      }
      setOpenApps((o) => ({ ...o, [id]: true }));
      setZOrder((z) => [...z.filter((x) => x !== id), id]);
      setActiveApp(id);
    },
    [allDone]
  );

  const closeApp = useCallback((id: AppId) => {
    setOpenApps((o) => ({ ...o, [id]: false }));
    setZOrder((z) => z.filter((x) => x !== id));
    setActiveApp((a) => (a === id ? null : a));
  }, []);

  const focusApp = useCallback((id: AppId) => {
    setZOrder((z) => (z[z.length - 1] === id ? z : [...z.filter((x) => x !== id), id]));
    setActiveApp(id);
  }, []);

  const minimizeApp = useCallback((id: AppId) => {
    setActiveApp((a) => (a === id ? null : a));
  }, []);

  const toggleMute = useCallback(() => {
    setMuted(sfx.toggleMuted());
  }, []);

  if (!state.booted) {
    return <BootScreen onDone={() => setBooted(true)} />;
  }

  if (!state.loggedIn) {
    return (
      <AnimatePresence>
        <LoginScreen key="login" onLogin={() => setLoggedIn(true)} />
      </AnimatePresence>
    );
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-midnight-800 font-sans text-slate-100 select-none">
      {/* wallpaper */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,#15223d_0%,#0a0f1e_52%,#05080f_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(251,191,36,0.05),transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_70%,rgba(5,8,15,0.55)_100%)]" />
      <SnowCanvas />

      {/* top-right OS badge */}
      <div className="pointer-events-none absolute right-5 top-5 z-10 text-right">
        <p className="text-[11px] font-semibold tracking-[0.3em] text-slate-500">JanaOS</p>
        <p className="text-[10px] text-slate-600">winter build</p>
      </div>

      {/* desktop icons */}
      <DesktopIcons
        corridorLocked={!allDone}
        glow={glow}
        onOpen={openApp}
      />

      {/* dev reset */}
      {devMode && (
        <div className="absolute bottom-16 left-3 z-50 flex gap-2">
          <button
            onClick={() => {
              reset();
              setOpenApps(initialOpenApps);
              setZOrder([]);
              setActiveApp(null);
            }}
            className="rounded-full border border-white/15 bg-slate-900/80 px-3 py-1 text-[10px] text-slate-400 backdrop-blur hover:text-white"
          >
            {DEV_RESET_LABEL}
          </button>
          {!state.gameCompleted && (
            <button
              onClick={() => setGameCompleted(true)}
              className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-[10px] text-cyan-300 backdrop-blur hover:bg-cyan-500/20"
            >
              {DEV_DONE_LABEL}
            </button>
          )}
        </div>
      )}

      {/* windows */}
      <AnimatePresence>
        {(Object.keys(openApps) as AppId[])
          .filter((id) => openApps[id])
          .map((id) => (
            <OSWindow
              key={id}
              config={{
                id,
                title: WINDOW_TITLES[id],
                width: WINDOW_SIZES[id].width,
                height: WINDOW_SIZES[id].height,
              }}
              zIndex={50 + zOrder.indexOf(id)}
              focused={activeApp === id}
              onClose={() => closeApp(id)}
              onFocus={() => focusApp(id)}
              onMinimize={() => minimizeApp(id)}
            >
              {id === 'notes' && <NotesApp onFlag={completeFlagWithToast} />}
              {id === 'whatsapp' && (
                <WhatsAppApp onFlag={completeFlagWithToast} gameCompleted={state.gameCompleted} />
              )}
              {id === 'music' && <MusicApp onFlag={completeFlagWithToast} />}
              {id === 'folder' && (
                <FolderApp
                  unlocked={state.folderUnlocked}
                  onSubmit={() => {
                    setFolderUnlocked(true);
                    completeFlagWithToast('schoolFolderUnlocked');
                  }}
                />
              )}
              {id === 'corridor' && (
                <CorridorApp
                  devMode={devMode}
                  gameCompleted={state.gameCompleted}
                  onDevFinish={() => setGameCompleted(true)}
                />
              )}
            </OSWindow>
          ))}
      </AnimatePresence>

      {/* locked-corridor alert */}
      <AnimatePresence>
        {showAlert && (
          <UnlockAlert doneCount={doneCount} onClose={() => setShowAlert(false)} />
        )}
      </AnimatePresence>

      {/* unlock glow toast */}
      <AnimatePresence>
        {glow && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="pointer-events-none absolute left-1/2 top-6 z-[70] -translate-x-1/2 rounded-full border border-cyan-300/40 bg-cyan-500/15 px-5 py-2 text-sm text-cyan-100 backdrop-blur"
          >
            {UNLOCK_GLOW_TITLE}
          </motion.div>
        )}
      </AnimatePresence>

      <Taskbar
        openApps={(Object.keys(openApps) as AppId[]).filter((id) => openApps[id])}
        activeApp={activeApp}
        onIconClick={(id) => (activeApp === id ? minimizeApp(id) : focusApp(id))}
        onCloseApp={closeApp}
        muted={muted}
        onToggleMute={toggleMute}
        toasts={toasts}
      />
    </div>
  );
}
