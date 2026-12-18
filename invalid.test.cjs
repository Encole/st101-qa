const test = require("node:test");
const assert = require("node:assert/strict");
const cart = require("./pricing");
const defaults = { unit: 100000, quantity: 3, stock: 8, member: true };
for (const [label, change, status] of [
  ["empty input", { quantity: NaN }, "QTY"],
  ["negative stock", { stock: -1 }, "DATA"],
  ["fractional stock", { stock: 1.5 }, "DATA"],
  ["non-boolean status", { member: "0" }, "DATA"],
  ["free item", { unit: 0 }, "DATA"],
  ["unsafe subtotal", { unit: Number.MAX_SAFE_INTEGER }, "DATA"],
  ["string quantity", { quantity: "3" }, "QTY"],
  ["null stock", { stock: null }, "DATA"]
]) {
  test(label, () => assert.deepEqual(cart({ ...defaults, ...change }), { status }));
}
