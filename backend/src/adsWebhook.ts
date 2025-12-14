import { Request, Response } from "express";
import { submitTapClick } from "./sui";

export async function rewardedAdsWebhook(req: Request, res: Response) {
  const { user, reward } = req.body;

  if (!user || !reward) {
    return res.status(400).send({ error: "invalid payload" });
  }

  // aici doar simulăm reward prin click artificial
  try {
    await submitTapClick(
      process.env.PACKAGE_ID!,
      user.playerId,
      user.trackerId,
      reward
    );

    res.send({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).send({ error: "chain error" });
  }
}
