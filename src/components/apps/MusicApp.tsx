import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Music2, ListMusic } from 'lucide-react';
import { MUSIC, type FlagKey } from '@/data/janaos';

interface Props {
  onFlag: (key: FlagKey) => void;
}

interface Track {
  id: string;
  title: string;
  src: string;
}

export default function MusicApp({ onFlag }: Props) {
  const [current, setCurrent] = useState<Track | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [available, setAvailable] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    onFlag('musicOpened');
  }, [onFlag]);

  useEffect(() => {
    if (!current) return;
    const a = new Audio(current.src);
    audioRef.current = a;
    a.addEventListener('timeupdate', () => {
      if (a.duration) setProgress((a.currentTime / a.duration) * 100);
    });
    a.addEventListener('ended', () => setPlaying(false));
    a.play()
      .then(() => setAvailable(true))
      .catch(() => setAvailable(false));
    return () => {
      a.pause();
      a.src = '';
      audioRef.current = null;
    };
  }, [current]);

  const toggle = () => {
    if (!current) return;
    if (playing) {
      audioRef.current?.pause();
      setPlaying(false);
    } else {
      audioRef.current
        ?.play()
        .then(() => setPlaying(true))
        .catch(() => setAvailable(false));
    }
  };

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-midnight-700/40 to-midnight-950/70">
      {/* now playing */}
      <div className="p-5 pb-3">
        <div className="hairline flex items-center gap-4 rounded-2xl bg-white/5 p-4">
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-rose-400 text-midnight-950 ${
              playing ? 'animate-pulse' : ''
            }`}
          >
            <Music2 size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-100">
              {current ? current.title : MUSIC.nowPlaying}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              {playing ? MUSIC.nowPlaying : MUSIC.paused}
            </p>
            <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-l from-amber-300 to-rose-400 transition-[width] duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <button
            onClick={toggle}
            disabled={!current}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-30"
            aria-label={playing ? MUSIC.pause : MUSIC.play}
          >
            {playing ? <Pause size={17} /> : <Play size={17} />}
          </button>
        </div>
      </div>

      {/* track list */}
      <div className="flex-1 px-5 pb-4">
        <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold tracking-widest text-slate-500">
          <ListMusic size={11} />
          قائمة التشغيل
        </p>
        <div className="space-y-1.5">
          {MUSIC.tracks.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setPlaying(true);
                setProgress(0);
                setCurrent(t);
              }}
              className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-right text-sm transition ${
                current?.id === t.id
                  ? 'border-amber-300/25 bg-amber-400/10 text-white'
                  : 'border-white/8 bg-white/4 text-slate-300 hover:border-white/15 hover:bg-white/8'
              }`}
            >
              <Play size={13} className="shrink-0 text-amber-300" />
              <span className="truncate">{t.title}</span>
            </button>
          ))}
        </div>
      </div>

      {!available && current && (
        <p className="border-t border-amber-300/15 bg-amber-400/5 px-5 py-2.5 text-[11px] leading-relaxed text-amber-200/70">
          {MUSIC.fallbackNotice}
        </p>
      )}
    </div>
  );
}
