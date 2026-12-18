import { useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { WHATSAPP, type FlagKey } from '@/data/janaos';

interface Props {
  onFlag: (key: FlagKey) => void;
  gameCompleted: boolean;
}

export default function WhatsAppApp({ onFlag, gameCompleted }: Props) {
  const [messages, setMessages] = useState(WHATSAPP.chat);
  const [draft, setDraft] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => onFlag('whatsappFirstPathDone'), 1200);
    return () => clearTimeout(t);
  }, [onFlag]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: 'me', text }]);
    setDraft('');
    if (gameCompleted) {
      setTimeout(() => {
        setMessages((m) => [
          ...m,
          { from: 'them', text: 'كنت عارف إنكِ هتوصلي هنا… مبروك يا جنى 🤍' },
        ]);
      }, 900);
    }
  };

  return (
    <div className="flex h-full flex-col bg-midnight-950/40">
      {/* header */}
      <div className="flex items-center gap-3 border-b border-white/8 bg-white/4 px-4 py-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-teal-400/70 to-cyan-600/60 text-sm font-semibold text-white shadow-inner">
          M
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-100">{WHATSAPP.headerName}</p>
          <p className="flex items-center gap-1.5 text-[11px] text-emerald-400/90">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {WHATSAPP.status}
          </p>
        </div>
      </div>

      {/* thread */}
      <div className="flex-1 space-y-2 overflow-y-auto p-4">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[78%] rounded-2xl px-4 py-2 text-sm leading-relaxed shadow-sm ${
              m.from === 'me'
                ? 'ml-auto rounded-br-md bg-emerald-700/70 text-white'
                : 'rounded-bl-md border border-white/8 bg-slate-700/60 text-slate-100'
            }`}
          >
            {m.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* composer */}
      <div className="flex items-center gap-2 border-t border-white/8 bg-white/4 p-3">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder={WHATSAPP.inputPlaceholder}
          className="flex-1 rounded-full border border-white/10 bg-midnight-900/70 px-4 py-2 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-emerald-400/40"
        />
        <button
          onClick={send}
          disabled={!draft.trim()}
          className="rounded-full bg-emerald-600/80 p-2.5 text-white transition hover:bg-emerald-500 disabled:opacity-35"
          aria-label="send"
        >
          <Send size={15} />
        </button>
      </div>
    </div>
  );
}
