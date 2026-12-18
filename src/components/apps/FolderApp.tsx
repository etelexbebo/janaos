import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Unlock, MapPin, PartyPopper, Heart } from 'lucide-react';
import {
  FOLDER_PASSWORD_HINT,
  FOLDER_PROMPT,
  FOLDER_WRONG_PASSWORD,
  MEMORY_TABS,
  PASSWORD,
} from '@/data/janaos';

const TAB_ICONS = [MapPin, PartyPopper, Heart];

export default function FolderApp({
  unlocked,
  onSubmit,
}: {
  unlocked: boolean;
  onSubmit: () => void;
}) {
  const [pw, setPw] = useState('');
  const [error, setError] = useState(false);
  const [tab, setTab] = useState(0);

  if (!unlocked) {
    const submit = () => {
      if (pw === PASSWORD) onSubmit();
      else {
        setError(true);
        setTimeout(() => setError(false), 1800);
      }
    };
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 bg-midnight-950/40 p-6 text-center">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="rounded-2xl border border-amber-300/25 bg-amber-400/8 p-4 text-amber-300"
        >
          <Lock size={24} />
        </motion.div>
        <p className="text-sm text-slate-200">{FOLDER_PROMPT}</p>
        <input
          type="password"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="••••"
          className={`w-44 rounded-xl border bg-midnight-900/70 px-4 py-2.5 text-center text-lg tracking-[0.45em] text-slate-100 outline-none transition ${
            error
              ? 'border-rose-500/60'
              : 'border-white/12 focus:border-amber-300/50 focus:shadow-[0_0_20px_-4px_rgba(251,191,36,0.3)]'
          }`}
        />
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-rose-400"
          >
            {FOLDER_WRONG_PASSWORD}
          </motion.p>
        )}
        <p className="text-[11px] text-slate-500">{FOLDER_PASSWORD_HINT}</p>
        <button
          onClick={submit}
          className="flex items-center gap-2 rounded-full bg-gradient-to-l from-amber-300 to-amber-400 px-7 py-2.5 text-sm font-semibold text-midnight-950 shadow-lg shadow-amber-500/20 transition hover:shadow-amber-400/35"
        >
          <Unlock size={15} />
          فتح
        </button>
      </div>
    );
  }

  const ActiveIcon = TAB_ICONS[tab] ?? MapPin;

  return (
    <div className="flex h-full flex-col bg-midnight-950/40">
      <div className="flex gap-1.5 border-b border-white/8 bg-white/4 p-2.5">
        {MEMORY_TABS.map((t, i) => {
          const Icon = TAB_ICONS[i] ?? MapPin;
          return (
            <button
              key={t.id}
              onClick={() => setTab(i)}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-[11px] transition sm:text-xs ${
                tab === i
                  ? 'border border-rose-300/25 bg-rose-400/10 text-white'
                  : 'border border-transparent text-slate-400 hover:bg-white/8 hover:text-slate-200'
              }`}
            >
              <Icon size={12} className="shrink-0 text-rose-300/80" />
              <span className="truncate">{t.label}</span>
            </button>
          );
        })}
      </div>
      <div className="flex-1 overflow-y-auto p-6">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="mb-4 flex items-center gap-2">
            <ActiveIcon size={15} className="text-rose-300" />
            <p className="text-sm font-semibold text-slate-100">{MEMORY_TABS[tab].label}</p>
          </div>
          <div className="hairline rounded-2xl bg-white/4 p-5">
            <p className="text-[15px] leading-[2.1] text-slate-200">{MEMORY_TABS[tab].text}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
