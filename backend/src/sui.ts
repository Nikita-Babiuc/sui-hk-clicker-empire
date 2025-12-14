import { SuiClient } from "@mysten/sui.js/client";
import { Ed25519Keypair } from "@mysten/sui.js/keypairs/ed25519";
import { TransactionBlock } from "@mysten/sui.js/transactions";
import dotenv from "dotenv";

dotenv.config();

export const suiClient = new SuiClient({
  url: process.env.SUI_RPC!,
});

let keypair: Ed25519Keypair | null = null;
try {
  if (process.env.ADMIN_PRIVATE_KEY) {
    const sk = Buffer.from(process.env.ADMIN_PRIVATE_KEY, "hex");
    if (sk.length !== 32) {
      throw new Error("ADMIN_PRIVATE_KEY must be 32 bytes (64 hex chars)");
    }
    keypair = Ed25519Keypair.fromSecretKey(Uint8Array.from(sk));
  } else {
    console.warn("ADMIN_PRIVATE_KEY not set — on-chain calls will be stubbed");
  }
} catch (e) {
  console.error("Failed to initialize admin keypair:", e);
  keypair = null;
}

/**
 * Apelează tap_click on-chain
 */
export async function submitTapClick(
  packageId: string,
  playerId: string,
  trackerId: string,
  clickCount: number
) {
  const tx = new TransactionBlock();

  tx.moveCall({
    target: `${packageId}::game::tap_click`,
    arguments: [
      tx.object(playerId),
      tx.object(trackerId),
      tx.pure.u64(clickCount),
    ],
  });

  tx.setGasBudget(5_000_000);

  if (!keypair) {
    console.warn("submitTapClick: keypair missing, returning stubbed response");
    return {
      digest: "stubbed-digest",
      status: "stubbed",
    } as any;
  }

  return suiClient.signAndExecuteTransactionBlock({
    transactionBlock: tx,
    signer: keypair,
  });
}
