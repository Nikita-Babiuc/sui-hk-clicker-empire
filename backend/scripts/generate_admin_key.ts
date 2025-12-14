import { randomBytes } from "crypto";
import fs from "fs";
import path from "path";

const key = randomBytes(32).toString("hex");
const envPath = path.join(__dirname, "..", ".env");

let envContent = "";
if (fs.existsSync(envPath)) {
  envContent = fs.readFileSync(envPath, "utf8");
}

if (!/ADMIN_PRIVATE_KEY=/.test(envContent)) {
  envContent += `\nADMIN_PRIVATE_KEY=${key}\n`;
  fs.writeFileSync(envPath, envContent, "utf8");
  console.log("Wrote ADMIN_PRIVATE_KEY to", envPath);
} else {
  console.log(".env already contains ADMIN_PRIVATE_KEY. No changes made.");
}

console.log("Generated admin private key (hex):", key);
