import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  OS,
  UNLOCK_ALERT_FOOTER,
  UNLOCK_ALERT_REMAINING,
  UNLOCK_ALERT_TITLE,
} from '@/data/janaos';
import { sfx } from '@/lib/sfx';

export function BootScreen({ onDone }: { onDone: () => void }) {
  const [line, setLine] = useState(0);

  useEffect(() => {
    const per = 520;
    const total = OS.bootLines.length * per + 600;
    const iv = setInterval(
      () => setLine((l) => Math.min(l + 1, OS.bootLines.length)),
      per
    );
    const t = setTimeout(onDone, total);
    return () => {
      clearInterval(iv);
      clearTimeout(t);
    };
  }, [onDone]);

  return (
    <motion.div
      exit={{ opacity: 0, filter: 'blur(8px)' }}
      transition={{ duration: 0.45 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-7 bg-midnight-950"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.06),transparent_65%)]" />

      <motion.div
        initial={{ scale: 0.7, opacity: 0, rotate: -12 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 180, damping: 16 }}
        className="relative flex h-20 w-20 items-center justify-center rounded-[22px] border border-cyan-300/25 bg-cyan-400/5 text-3xl text-cyan-200 shadow-[0_0_50px_-8px_rgba(56,189,248,0.4)]"
      >
        ❄
        <motion.span
          className="absolute inset-0 rounded-[22px] border border-cyan-300/30"
          animate={{ opacity: [0.6, 0.15, 0.6] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        />
      </motion.div>

      <div className="text-center">
        <p className="text-xl font-semibold tracking-[0.35em] text-slate-100 text-glow">
          {OS.name}
        </p>
        <p className="mt-1 text-[11px] tracking-widest text-slate-500">{OS.version}</p>
      </div>

      <div className="h-[3px] w-56 overflow-hidden rounded-full bg-white/8">
        <motion.div
          className="h-full rounded-full bg-gradient-to-l from-cyan-400 via-sky-300 to-teal-300"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 2.1, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>

      <p className="h-4 text-xs text-slate-500">{OS.bootLines[line]}</p>

      <button
        onClick={() => {
          sfx.play('click');
          onDone();
        }}
        className="absolute bottom-10 rounded-full border border-white/10 bg-white/5 px-6 py-1.5 text-xs text-slate-400 backdrop-blur transition hover:border-white/25 hover:bg-white/10 hover:text-white"
      >
        {OS.bootSkip}
      </button>
    </motion.div>
  );
}

export function LoginScreen({ onLogin }: { onLogin: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-10 bg-[#070b16]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(103,232,249,0.08),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(251,191,36,0.04),transparent_55%)]" />

      <motion.div
        initial={{ y: 26, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex flex-col items-center gap-7"
      >
        <div className="relative">
          <div className="absolute -inset-3 rounded-full bg-cyan-400/10 blur-2xl" />
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-slate-600/50 to-slate-900/70 text-3xl text-slate-100 shadow-xl shadow-cyan-500/10 backdrop-blur">
            ❄
          </div>
        </div>

        <div className="text-center">
          <h1 className="text-4xl font-bold text-white text-glow">{OS.userName}</h1>
          <p className="mt-3 text-sm text-slate-400">{OS.userSubtitle}</p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 42px -6px rgba(45,212,191,0.5)' }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            sfx.unlockAudio();
            sfx.play('chime');
            onLogin();
          }}
          className="mt-1 rounded-full bg-gradient-to-l from-cyan-500 via-sky-400 to-teal-300 px-12 py-3 text-base font-semibold text-midnight-950 shadow-lg shadow-cyan-500/25"
        >
          {OS.loginButton}
        </motion.button>

        <p className="text-[11px] text-slate-600">{OS.loginHint}</p>
      </motion.div>
    </motion.div>
  );
}

export function UnlockAlert({
  doneCount,
  onClose,
}: {
  doneCount: number;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, y: 16, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.94, y: 10, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="glass hairline mx-4 w-full max-w-sm rounded-3xl p-7 text-center shadow-window"
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-300/25 bg-amber-400/10 text-2xl text-amber-200">
          🔒
        </div>
        <h3 className="mb-2 text-lg font-semibold text-white">{UNLOCK_ALERT_TITLE}</h3>
        <p className="text-sm font-medium text-cyan-300">{UNLOCK_ALERT_REMAINING(doneCount)}</p>
        <p className="mt-2.5 text-xs leading-relaxed text-slate-500">{UNLOCK_ALERT_FOOTER}</p>
        <button
          onClick={() => {
            sfx.play('click');
            onClose();
          }}
          className="mt-6 w-full rounded-full border border-white/10 bg-white/8 py-2.5 text-sm text-slate-200 transition hover:border-white/25 hover:bg-white/15"
        >
          تمام
        </button>
      </motion.div>
    </motion.div>
  );
}
