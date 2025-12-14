import { API_BASE } from '@/lib/constants';

export default async function StatusPage() {
  let status: any = null;
  try {
    const res = await fetch(`${API_BASE}/health`, { cache: 'no-store' });
    status = await res.json();
  } catch (e) {
    status = { error: String(e) };
  }

  return (
    <main>
      <h1>Backend status</h1>
      <pre>{JSON.stringify(status, null, 2)}</pre>
    </main>
  );
}
