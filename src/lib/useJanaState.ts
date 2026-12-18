import { useCallback, useEffect, useRef, useState } from 'react';
import {
  FLAG_LABELS,
  STORAGE_KEY,
  TOTAL_FLAGS,
  type AppId,
  type FlagKey,
} from '@/data/janaos';

export interface JanaState {
  booted: boolean;
  loggedIn: boolean;
  flags: Record<FlagKey, boolean>;
  gameCompleted: boolean;
  folderUnlocked: boolean;
}

const initial: JanaState = {
  booted: false,
  loggedIn: false,
  flags: {
    notesOpened: false,
    whatsappFirstPathDone: false,
    musicOpened: false,
    schoolFolderUnlocked: false,
  },
  gameCompleted: false,
  folderUnlocked: false,
};

function load(): JanaState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initial;
    const parsed = JSON.parse(raw) as Partial<JanaState>;
    return {
      ...initial,
      ...parsed,
      flags: { ...initial.flags, ...(parsed.flags ?? {}) },
    };
  } catch {
    return initial;
  }
}

export function useJanaState() {
  const [state, setState] = useState<JanaState>(load);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable */
    }
  }, [state]);

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
    },
    []
  );

  const completeFlag = useCallback((key: FlagKey) => {
    setState((s) => (s.flags[key] ? s : { ...s, flags: { ...s.flags, [key]: true } }));
  }, []);

  const setLoggedIn = useCallback((v: boolean) => {
    setState((s) => ({ ...s, loggedIn: v }));
  }, []);

  const setBooted = useCallback((v: boolean) => {
    setState((s) => ({ ...s, booted: v }));
  }, []);

  const setFolderUnlocked = useCallback((v: boolean) => {
    setState((s) => ({ ...s, folderUnlocked: v }));
  }, []);

  const setGameCompleted = useCallback((v: boolean) => {
    setState((s) => ({ ...s, gameCompleted: v }));
  }, []);

  const reset = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setState({ ...initial });
  }, []);

  const doneCount = (Object.keys(FLAG_LABELS) as FlagKey[]).filter(
    (k) => state.flags[k]
  ).length;

  const allDone = doneCount >= TOTAL_FLAGS;

  return {
    state,
    doneCount,
    allDone,
    completeFlag,
    setLoggedIn,
    setBooted,
    setFolderUnlocked,
    setGameCompleted,
    reset,
    canOpenCorridor: allDone,
  };
}

export type OpenApps = Record<AppId, boolean>;

export const initialOpenApps: OpenApps = {
  notes: false,
  whatsapp: false,
  music: false,
  folder: false,
  corridor: false,
};
