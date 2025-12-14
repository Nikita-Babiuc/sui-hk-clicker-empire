'use client';

export function Providers({ children }: { children: React.ReactNode }) {
  // Wallet providers are not required for local dev. This is a noop wrapper.
  return <>{children}</>;
}
