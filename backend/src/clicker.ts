type ClickSession = {
  count: number;
};

const sessions = new Map<string, ClickSession>();

export function addClick(user: string) {
  const session = sessions.get(user) || { count: 0 };
  session.count += 1;
  sessions.set(user, session);
}

export function flushClicks(user: string): number {
  const session = sessions.get(user);
  if (!session) return 0;

  sessions.delete(user);
  return session.count;
}
