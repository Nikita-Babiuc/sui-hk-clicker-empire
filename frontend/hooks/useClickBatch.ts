import { useRef, useState } from 'react';
import { API_BASE } from '@/lib/constants';

export function useClickBatch() {
  const pending = useRef(0);
  const [, setTick] = useState(0);

  function registerClick() {
    pending.current += 1;
    setTick(t => t + 1);
    // Send click to backend
    fetch(`${API_BASE}/click`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user: 'test-user' }),
    }).catch(() => {});
  }

  function flushClicksLocal() {
    const v = pending.current;
    pending.current = 0;
    setTick(t => t + 1);
    return v;
  }

  return {
    registerClick,
    flushClicks: flushClicksLocal,
    get pendingClicks() {
      return pending.current;
    }
  };
}
