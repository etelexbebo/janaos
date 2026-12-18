import { motion } from 'framer-motion';
import { FileText, MessageCircle, Music, FolderLock, DoorOpen, Lock } from 'lucide-react';
import { ICONS, type AppId } from '@/data/janaos';
import { sfx } from '@/lib/sfx';

const ICONS_MAP: Record<AppId, React.ReactNode> = {
  notes: <FileText size={26} />,
  whatsapp: <MessageCircle size={26} />,
  music: <Music size={26} />,
  folder: <FolderLock size={26} />,
  corridor: <DoorOpen size={26} />,
};

const COLORS: Record<AppId, string> = {
  notes: 'from-amber-300/20 to-amber-500/5 text-amber-200 border-amber-200/20',
  whatsapp: 'from-emerald-300/20 to-emerald-500/5 text-emerald-200 border-emerald-200/20',
  music: 'from-rose-300/20 to-rose-500/5 text-rose-200 border-rose-200/20',
  folder: 'from-slate-300/15 to-slate-500/5 text-slate-300 border-slate-200/15',
  corridor: 'from-cyan-300/20 to-cyan-500/5 text-cyan-200 border-cyan-200/20',
};

export default function DesktopIcons({
  corridorLocked,
  glow,
  onOpen,
}: {
  corridorLocked: boolean;
  glow: boolean;
  onOpen: (id: AppId) => void;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 p-5 pt-6">
      <div className="pointer-events-auto flex w-[76px] flex-col gap-5 sm:w-24">
        {ICONS.map((icon, i) => {
          const isLocked = icon.id === 'corridor' && corridorLocked;
          const isGlowing = glow && icon.id === 'corridor';
          return (
            <motion.button
              key={icon.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: isLocked ? 1 : 1.07, y: -2 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                sfx.play('click');
                onOpen(icon.id);
              }}
              className="group relative flex flex-col items-center gap-2 rounded-2xl focus:outline-none"
            >
              <div
                className={`relative flex h-[52px] w-[52px] items-center justify-center rounded-2xl border bg-gradient-to-br backdrop-blur-md transition-all duration-300 sm:h-14 sm:w-14 ${COLORS[icon.id]} ${
                  isLocked
                    ? 'opacity-45 saturate-50'
                    : 'shadow-md shadow-black/40 group-hover:shadow-lg'
                } ${
                  isGlowing
                    ? 'border-cyan-200/60 shadow-[0_0_36px_rgba(103,232,249,0.6)] opacity-100'
                    : ''
                }`}
              >
                {ICONS_MAP[icon.id]}
                {isGlowing && (
                  <motion.span
                    className="absolute -inset-1 rounded-2xl border border-cyan-300/50"
                    animate={{ opacity: [0.7, 0.2, 0.7] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                  />
                )}
                {isLocked && (
                  <span className="absolute -bottom-1.5 -left-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-white/15 bg-midnight-900 text-amber-300 shadow">
                    <Lock size={10} />
                  </span>
                )}
              </div>
              <span
                className={`max-w-full truncate rounded-md px-1.5 py-0.5 text-center text-[10px] leading-tight transition sm:text-[11px] ${
                  isLocked
                    ? 'text-slate-500'
                    : 'text-slate-300 group-hover:bg-white/10 group-hover:text-white'
                }`}
              >
                {icon.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
