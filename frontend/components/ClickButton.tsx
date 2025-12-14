export function ClickButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} style={{ padding: '1rem', fontSize: '1.25rem' }}>
      Click!
    </button>
  );
}
