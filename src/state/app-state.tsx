import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';

import type { StateFilter } from '@/data/stories';

type Toast = { id: number; message: string; undo?: () => void };

type AppState = {
  saved: string[];
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
  removeSaved: (id: string) => void;
  stateFilter: StateFilter;
  setStateFilter: (value: StateFilter) => void;
  notifications: boolean;
  setNotifications: (value: boolean) => void;
  topics: string[];
  setTopics: (value: string[]) => void;
  toast: Toast | null;
  showToast: (message: string, undo?: () => void) => void;
  hideToast: () => void;
};

const AppStateContext = createContext<AppState | null>(null);

/** The prototype starts with these three stories saved. */
const INITIAL_SAVED = ['housing-measures', 'senate-energy-bill', 'negative-dipole'];
const INITIAL_TOPICS = ['National', 'Politics', 'Business', 'Sport', 'Environment', 'Health'];

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<string[]>(INITIAL_SAVED);
  const [stateFilter, setStateFilter] = useState<StateFilter>('All');
  const [notifications, setNotifications] = useState(true);
  const [topics, setTopics] = useState<string[]>(INITIAL_TOPICS);
  const [toast, setToast] = useState<Toast | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hideToast = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    setToast(null);
  }, []);

  const showToast = useCallback((message: string, undo?: () => void) => {
    if (timer.current) clearTimeout(timer.current);
    setToast({ id: Date.now(), message, undo });
    timer.current = setTimeout(() => setToast(null), undo ? 3500 : 2000);
  }, []);

  const removeAt = useCallback(
    (id: string) => {
      const index = saved.indexOf(id);
      if (index < 0) return;
      setSaved((list) => list.filter((s) => s !== id));
      showToast('Removed from Saved', () => {
        setSaved((current) => {
          if (current.includes(id)) return current;
          const restored = [...current];
          restored.splice(Math.min(index, restored.length), 0, id);
          return restored;
        });
        hideToast();
      });
    },
    [saved, showToast, hideToast],
  );

  const toggleSaved = useCallback(
    (id: string) => {
      if (saved.includes(id)) {
        removeAt(id);
      } else {
        setSaved((list) => [id, ...list]);
        showToast('Added to Saved');
      }
    },
    [saved, removeAt, showToast],
  );

  const value = useMemo<AppState>(
    () => ({
      saved,
      isSaved: (id) => saved.includes(id),
      toggleSaved,
      removeSaved: removeAt,
      stateFilter,
      setStateFilter,
      notifications,
      setNotifications,
      topics,
      setTopics,
      toast,
      showToast,
      hideToast,
    }),
    [saved, toggleSaved, removeAt, stateFilter, notifications, topics, toast, showToast, hideToast],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
