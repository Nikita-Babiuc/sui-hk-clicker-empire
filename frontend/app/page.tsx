"use client";

import { ClickButton } from "@/components/ClickButton";
import { EnergyPanel } from "@/components/EnergyPanel";
import { ClaimButton } from "@/components/ClaimButton";
import { useClickBatch } from "@/hooks/useClickBatch";
import { usePlayer } from "@/hooks/usePlayer";
import { API_BASE } from "@/lib/constants";

export default function Home() {
  const playerId = "test-user"; // local test id

  const player = usePlayer(playerId);
  const clickBatch = useClickBatch();

  async function syncClicks() {
    const clicks = clickBatch.flushClicks();
    if (!clicks) return;

    // Fallback: call backend to flush clicks (server will submit tx or stub)
    try {
      const res = await fetch(`${API_BASE}/flush`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playerId, trackerId: "0x2" }),
      });
      const data = await res.json();
      console.log("flush result", data);
    } catch (e) {
      console.error("flush failed", e);
    }
  }

  async function claim() {
    alert("Connect wallet to claim rewards (not configured in this dev build)");
  }

  return (
    <main>
      <h1>⚡ Sui Clicker</h1>

      {player && (
        <EnergyPanel energy={Number(player.energy)} unclaimed={Number(player.unclaimed)} />
      )}

      <ClickButton onClick={clickBatch.registerClick} />

      <button onClick={syncClicks}>Sync ({clickBatch.pendingClicks})</button>

      <ClaimButton onClaim={claim} disabled={!player || player.unclaimed === "0"} />
    </main>
  );
}
