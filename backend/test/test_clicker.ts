import assert from "assert";
import { addClick, flushClicks } from "../src/clicker";

function runTests() {
  // Setup
  addClick("alice");
  addClick("alice");
  addClick("bob");

  // Assertions
  const aliceClicks = flushClicks("alice");
  assert.strictEqual(aliceClicks, 2, `expected alice to have 2 clicks, got ${aliceClicks}`);

  const aliceAfter = flushClicks("alice");
  assert.strictEqual(aliceAfter, 0, `expected alice to have 0 clicks after flush, got ${aliceAfter}`);

  const bobClicks = flushClicks("bob");
  assert.strictEqual(bobClicks, 1, `expected bob to have 1 click, got ${bobClicks}`);

  console.log("✅ clicker tests passed");
}

try {
  runTests();
  process.exit(0);
} catch (e) {
  console.error("❌ clicker tests failed:", e);
  process.exit(1);
}
