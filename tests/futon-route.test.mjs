import { test } from "node:test";
import assert from "node:assert/strict";
import { chooseFutonRoute } from "../src/lib/futon-route.mjs";

for (const [item, care, carry, expected] of [
  ["duvet", "machine", "yes", "store"],
  ["futon", "machine", "yes", "dedicated"],
  ["futon", "wash-only", "yes", "wash-only"],
  ["duvet", "wash-only", "yes", "wash-only"],
  ["futon", "machine", "no", "delivery"],
  ["duvet", "machine", "no", "cleaner"],
  ["duvet", "check", "no", "confirm"],
  ["futon", "check", "yes", "confirm"],
  ["unknown", "machine", "yes", "confirm"],
  ["", "machine", "yes", null],
]) {
  test(`${item}/${care}/${carry} → ${expected}`, () => {
    assert.equal(chooseFutonRoute({ item, care, carry }), expected);
  });
}
