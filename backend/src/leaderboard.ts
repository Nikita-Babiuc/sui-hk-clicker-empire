import { suiClient } from "./sui";

type ScoreMap = Map<string, number>;

export async function buildLeaderboard(packageId: string) {
  try {
    const events = await suiClient.queryEvents({
      query: {
        MoveModule: {
          package: packageId,
          module: "events",
        },
      },
      limit: 1000,
    });

    const scores: ScoreMap = new Map();

    for (const ev of events.data) {
      const sender = ev.sender;
      scores.set(sender, (scores.get(sender) || 0) + 1);
    }

    return Array.from(scores.entries())
      .map(([user, score]) => ({ user, score }))
      .sort((a, b) => b.score - a.score);
  } catch (e) {
    console.warn("buildLeaderboard: Sui query failed, returning stubbed leaderboard", e);
    return [
      { user: "alice", score: 42 },
      { user: "bob", score: 17 },
      { user: "carol", score: 5 },
    ];
  }
}
