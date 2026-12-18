import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Maximize2, Minimize2, X } from 'lucide-react';
import { sfx } from '@/lib/sfx';

export interface WindowConfig {
  id: string;
  title: string;
  width: number;
  height: number;
}

interface Props {
  config: WindowConfig;
  zIndex: number;
  focused: boolean;
  onClose: () => void;
  onFocus: () => void;
  onMinimize: () => void;
  children: React.ReactNode;
}

type Rect = { x: number; y: number; w: number; h: number };

const MOBILE_MAX = 768;
const TASKBAR_H = 56;

function clampRect(rect: Rect): Rect {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const win = {
    ...rect,
    w: Math.min(rect.w, w - 24),
    h: Math.min(rect.h, h - TASKBAR_H - 24),
  };
  win.x = Math.max(8, Math.min(win.x, w - win.w - 8));
  win.y = Math.max(8, Math.min(win.y, h - TASKBAR_H - win.h - 8));
  return win;
}

export default function OSWindow({
  config,
  zIndex,
  focused,
  onClose,
  onFocus,
  onMinimize,
  children,
}: Props) {
  const isMobileViewport = () => window.innerWidth < MOBILE_MAX;
  const [mobile, setMobile] = useState(isMobileViewport);
  const [maximized, setMaximized] = useState(false);
  const dragRef = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null);
  const resizeRef = useRef<{ sx: number; sy: number; w: number; h: number } | null>(null);
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  const [size, setSize] = useState<{ w: number; h: number }>({
    w: config.width,
    h: config.height,
  });

  useEffect(() => {
    const onResize = () => setMobile(window.innerWidth < MOBILE_MAX);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const rect: Rect = {
    x: dragPos?.x ?? Math.max(8, (window.innerWidth - size.w) / 2),
    y: dragPos?.y ?? Math.max(8, (window.innerHeight - TASKBAR_H - size.h) / 2),
    w: size.w,
    h: size.h,
  };

  const onPointerDownDrag = useCallback(
    (e: React.PointerEvent) => {
      if (mobile || maximized) return;
      onFocus();
      dragRef.current = { sx: e.clientX, sy: e.clientY, ox: rect.x, oy: rect.y };
    },
    [mobile, maximized, onFocus, rect.x, rect.y]
  );

  const onPointerDownResize = useCallback(
    (e: React.PointerEvent) => {
      if (mobile || maximized) return;
      onFocus();
      resizeRef.current = { sx: e.clientX, sy: e.clientY, w: rect.w, h: rect.h };
    },
    [mobile, maximized, onFocus, rect.w, rect.h]
  );

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (dragRef.current) {
        const d = dragRef.current;
        setDragPos(
          clampRect({
            x: d.ox + (e.clientX - d.sx),
            y: d.oy + (e.clientY - d.sy),
            w: rect.w,
            h: rect.h,
          })
        );
      } else if (resizeRef.current) {
        const r = resizeRef.current;
        setSize({
          w: Math.max(280, r.w + (e.clientX - r.sx)),
          h: Math.max(200, r.h + (e.clientY - r.sy)),
        });
      }
    };
    const up = () => {
      dragRef.current = null;
      resizeRef.current = null;
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
  }, [rect.w, rect.h]);

  useEffect(() => {
    sfx.play('windowOpen');
    return () => sfx.play('windowClose');
  }, []);

  if (mobile) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 28 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="glass hairline fixed inset-x-2 bottom-[62px] top-[50px] z-40 flex flex-col overflow-hidden rounded-3xl shadow-window-focus"
        onPointerDown={onFocus}
      >
        <div className="flex items-center justify-between border-b border-white/8 bg-white/4 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300/80" />
            <span className="truncate text-[13px] font-medium text-slate-100">
              {config.title}
            </span>
          </div>
          <button
            onClick={() => {
              sfx.play('click');
              onClose();
            }}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
            aria-label="close"
          >
            <X size={15} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">{children}</div>
      </motion.div>
    );
  }

  const style: React.CSSProperties = maximized
    ? {
        left: 10,
        top: 10,
        width: window.innerWidth - 20,
        height: window.innerHeight - TASKBAR_H - 20,
        zIndex,
      }
    : { left: rect.x, top: rect.y, width: rect.w, height: rect.h, zIndex };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 8 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      style={style}
      className={`glass fixed flex flex-col overflow-hidden rounded-2xl transition-shadow duration-300 ${
        focused
          ? 'border border-cyan-200/20 shadow-window-focus'
          : 'border border-white/8 shadow-window'
      }`}
      onPointerDown={onFocus}
    >
      {/* title bar */}
      <div
        onPointerDown={onPointerDownDrag}
        onDoubleClick={() => setMaximized((m) => !m)}
        className={`flex cursor-grab items-center justify-between border-b px-3.5 py-2.5 select-none active:cursor-grabbing ${
          focused ? 'border-white/10 bg-white/6' : 'border-white/8 bg-white/4'
        }`}
      >
        <div className="flex items-center gap-2">
          <span
            className={`h-1.5 w-1.5 rounded-full transition ${
              focused ? 'bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.8)]' : 'bg-slate-600'
            }`}
          />
          <span
            className={`truncate text-[13px] font-medium ${
              focused ? 'text-slate-100' : 'text-slate-400'
            }`}
          >
            {config.title}
          </span>
        </div>
        <div className="flex items-center gap-0.5">
          <button
            onClick={() => {
              sfx.play('click');
              onMinimize();
            }}
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-white/10 hover:text-white"
            aria-label="minimize"
          >
            <Minus size={13} />
          </button>
          <button
            onClick={() => {
              sfx.play('click');
              setMaximized((m) => !m);
            }}
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-white/10 hover:text-white"
            aria-label="maximize"
          >
            {maximized ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
          </button>
          <button
            onClick={() => {
              sfx.play('click');
              onClose();
            }}
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-rose-500/80 hover:text-white"
            aria-label="close"
          >
            <X size={13} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto" dir="rtl">
        {children}
      </div>

      {!maximized && (
        <div
          onPointerDown={onPointerDownResize}
          className="absolute bottom-0 right-0 z-10 h-5 w-5 cursor-nwse-resize"
        >
          <div className="absolute bottom-1.5 right-1.5 h-2.5 w-2.5 rounded-[3px] border-b-2 border-l-2 border-white/25 transition hover:border-cyan-300/60" />
        </div>
      )}
    </motion.div>
  );
}
