export function EnergyPanel({ energy, unclaimed }: { energy: number; unclaimed: number }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <div>⚡ Energy: {energy}</div>
      <div>💰 Unclaimed: {unclaimed}</div>
    </div>
  );
}
