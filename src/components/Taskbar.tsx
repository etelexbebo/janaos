import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Bell, LayoutGrid } from 'lucide-react';
import { TASKBAR, WINDOW_TITLES, type AppId } from '@/data/janaos';
import { sfx } from '@/lib/sfx';

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const iv = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(iv);
  }, []);
  return now;
}

const arDate = (d: Date) =>
  d.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' });

export function Taskbar({
  openApps,
  activeApp,
  onIconClick,
  onCloseApp,
  muted,
  onToggleMute,
  toasts,
}: {
  openApps: AppId[];
  activeApp: AppId | null;
  onIconClick: (id: AppId) => void;
  onCloseApp: (id: AppId) => void;
  muted: boolean;
  onToggleMute: () => void;
  toasts: { id: number; text: string }[];
}) {
  const now = useClock();
  const [showPanel, setShowPanel] = useState(false);

  const time = useMemo(
    () => now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),
    [now]
  );

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-50 flex h-14 items-center gap-1.5 border-t border-white/10 bg-midnight-950/75 px-3 shadow-dock backdrop-blur-2xl">
        {/* open window tabs */}
        <div className="flex flex-1 items-center gap-1.5 overflow-x-auto">
          {openApps.length === 0 && (
            <span className="flex items-center gap-1.5 px-3 text-[11px] text-slate-600">
              <LayoutGrid size={12} />
              {TASKBAR.noNotifications}
            </span>
          )}
          {openApps.map((id) => (
            <motion.button
              key={id}
              layout
              onClick={() => onIconClick(id)}
              onDoubleClick={() => onCloseApp(id)}
              className={`flex max-w-[170px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs transition ${
                activeApp === id
                  ? 'border-cyan-300/30 bg-cyan-400/15 text-white'
                  : 'border-transparent bg-white/5 text-slate-300 hover:border-white/15 hover:bg-white/10'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  activeApp === id ? 'bg-cyan-300' : 'bg-slate-500'
                }`}
              />
              <span className="truncate">{WINDOW_TITLES[id]}</span>
            </motion.button>
          ))}
        </div>

        {/* notifications */}
        <div className="relative flex items-center">
          <button
            onClick={() => {
              sfx.play('click');
              setShowPanel((s) => !s);
            }}
            className={`relative rounded-lg p-2 transition hover:bg-white/10 ${
              showPanel ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'
            }`}
            title={TASKBAR.notificationsTitle}
          >
            <Bell size={16} />
            {toasts.length > 0 && (
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_6px_rgba(103,232,249,0.9)]" />
            )}
          </button>

          {showPanel && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="glass hairline absolute bottom-12 left-0 w-72 rounded-2xl p-3 shadow-window"
            >
              <p className="mb-2 text-[10px] font-semibold tracking-widest text-slate-500">
                {TASKBAR.notificationsTitle}
              </p>
              {toasts.length === 0 ? (
                <p className="py-3 text-center text-xs text-slate-600">
                  {TASKBAR.noNotifications}
                </p>
              ) : (
                <div className="space-y-1.5">
                  {toasts.map((t) => (
                    <div
                      key={t.id}
                      className="rounded-xl border border-white/8 bg-white/5 px-3.5 py-2.5 text-xs leading-relaxed text-slate-200"
                    >
                      {t.text}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* mute */}
        <button
          onClick={() => {
            onToggleMute();
            sfx.play('click');
          }}
          className={`rounded-lg p-2 transition hover:bg-white/10 ${
            muted ? 'text-slate-500' : 'text-cyan-300'
          }`}
          title={muted ? TASKBAR.unmuteTitle : TASKBAR.muteTitle}
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        {/* clock */}
        <div className="ml-1 rounded-lg px-2 py-1 text-right">
          <p className="text-sm font-semibold leading-tight text-slate-100">{time}</p>
          <p className="text-[10px] leading-tight text-slate-400">{arDate(now)}</p>
        </div>
      </div>
    </>
  );
}
