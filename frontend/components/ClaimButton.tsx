export function ClaimButton({ onClaim, disabled }: { onClaim: () => void; disabled?: boolean }) {
  return (
    <button onClick={onClaim} disabled={disabled} style={{ marginLeft: '1rem' }}>
      Claim
    </button>
  );
}
