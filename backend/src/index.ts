import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { rewardedAdsWebhook } from "./adsWebhook";
import { buildLeaderboard } from "./leaderboard";
import { submitTapClick } from "./sui";

import { clickLimiter } from "./rateLimit";
import { addClick, flushClicks } from "./clicker";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.post("/click", async (req, res) => {
  const { user } = req.body;

  if (!user) {
    return res.status(400).send({ error: "user missing" });
  }

  try {
    await clickLimiter.consume(user);
    addClick(user);
    res.send({ ok: true });
  } catch {
    res.status(429).send({ error: "rate limited" });
  }
});

app.post("/flush", async (req, res) => {
  const { playerId, trackerId } = req.body;

  const clicks = flushClicks(playerId);

  if (clicks === 0) {
    return res.send({ clicks: 0 });
  }

  try {
    const tx = await submitTapClick(
      process.env.PACKAGE_ID!,
      playerId,
      trackerId,
      clicks
    );

    res.send({ clicks, txDigest: tx.digest });
  } catch (e) {
    console.error(e);
    res.status(500).send({ error: "tx failed" });
  }
});

app.get('/health', async (_req, res) => {
  const hasKey = !!process.env.ADMIN_PRIVATE_KEY;
  const hasPackage = !!process.env.PACKAGE_ID;
  const suiRpc = process.env.SUI_RPC || null;

  let rpcOk = false;
  if (suiRpc) {
    try {
      // simple HTTP check
      const resp = await fetch(suiRpc, { method: 'POST', body: JSON.stringify({ jsonrpc: '2.0', method: 'rpc.health', params: [], id: 1 }), headers: { 'Content-Type': 'application/json' } });
      rpcOk = resp.ok;
    } catch (e) {
      rpcOk = false;
    }
  }

  res.send({ ok: true, hasKey, hasPackage, suiRpc, rpcOk });
});


app.listen(3000, () => {
  console.log("🚀 Backend running on http://localhost:3000");
});

app.post("/ads/reward", rewardedAdsWebhook);

app.get("/leaderboard", async (_, res) => {
  const data = await buildLeaderboard(process.env.PACKAGE_ID!);
  res.send(data);
});