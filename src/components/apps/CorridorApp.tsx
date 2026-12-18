import { motion } from 'framer-motion';
import { Box } from 'lucide-react';
import { CORRIDOR } from '@/data/janaos';

interface Props {
  devMode: boolean;
  gameCompleted: boolean;
  onDevFinish: () => void;
}

export default function CorridorApp({ devMode, gameCompleted, onDevFinish }: Props) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 bg-gradient-to-b from-midnight-700/50 to-midnight-950/80 p-7 text-center" dir="rtl">
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-200/25 bg-cyan-400/8 text-cyan-200"
      >
        <Box size={28} />
      </motion.div>

      <div className="hairline max-w-sm rounded-2xl bg-white/4 p-5">
        <p className="mb-2 text-sm font-semibold text-slate-100">{CORRIDOR.statusTitle}</p>
        <p className="text-xs leading-[1.9] text-slate-400">{CORRIDOR.statusBody}</p>
      </div>

      <div className="flex items-center gap-2 text-[11px] text-slate-500">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            gameCompleted
              ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
              : 'animate-pulse bg-amber-300'
          }`}
        />
        {gameCompleted ? CORRIDOR.readyLabel : CORRIDOR.loadingLabel}
      </div>

      {devMode && (
        <button
          onClick={onDevFinish}
          className="rounded-full border border-white/12 bg-white/8 px-5 py-2 text-xs text-slate-200 transition hover:border-cyan-300/40 hover:bg-cyan-400/10 hover:text-cyan-100"
        >
          {CORRIDOR.devToggleLabel}
        </button>
      )}
    </div>
  );
}
