import { useEffect, useState } from 'react';
import { API_BASE } from '@/lib/constants';

export function usePlayer(playerId: string) {
  const [player, setPlayer] = useState<any | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API_BASE}/leaderboard`);
        const data = await res.json();
        // find player entry
        const entry = data.find((e: any) => e.user === playerId) || null;
        setPlayer({ energy: entry ? entry.score : 0, unclaimed: 0 });
      } catch (e) {
        setPlayer({ energy: 0, unclaimed: 0 });
      }
    }
    load();
  }, [playerId]);

  return player;
}
