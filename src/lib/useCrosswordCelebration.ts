import { useEffect, useRef, useState } from 'react';
import { STORAGE_KEY } from './crossword';

const TIMER_KEY = `${STORAGE_KEY}-started-at`;
function readStart() {
  try {
    const value = Number(localStorage.getItem(TIMER_KEY));
    return Number.isFinite(value) && value > 0 && value <= Date.now() ? value : null;
  } catch { return null; }
}

export function useCrosswordCelebration(complete: boolean, rankedStartedAt?: number) {
  const startedAt = useRef<number | null>(readStart());
  const edited = useRef(false);
  const celebrated = useRef(false);
  const [elapsed, setElapsed] = useState<number | null>(null);
  const [open, setOpen] = useState(false);

  const begin = () => {
    edited.current = true;
    if (startedAt.current === null) {
      startedAt.current = Date.now();
      try { localStorage.setItem(TIMER_KEY, String(startedAt.current)); } catch { /* Keep timing in memory. */ }
    }
  };
  const reset = () => {
    startedAt.current = null;
    edited.current = false;
    celebrated.current = false;
    setElapsed(null);
    setOpen(false);
    try { localStorage.removeItem(TIMER_KEY); } catch { /* Keep timing in memory. */ }
  };

  useEffect(() => {
    if (!complete || !edited.current || celebrated.current) return;
    celebrated.current = true;
    const start = rankedStartedAt ?? startedAt.current ?? Date.now();
    setElapsed(Math.max(0, Math.floor((Date.now() - start) / 1000)));
    setOpen(true);
  }, [complete, rankedStartedAt]);

  return { begin, reset, elapsed, open, setOpen };
}
