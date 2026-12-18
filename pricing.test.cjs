const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const calculate = require("./pricing");
const lines = fs.readFileSync(path.join(__dirname, "cases.csv"), "utf8").trim().split(/\r?\n/);
const seen = new Set();
for (const line of lines.slice(1)) {
  const [id, price, count, left, flag, status, expected] = line.split(",");
  test(id + " " + status, () => {
    assert.ok(!seen.has(id), "duplicate case");
    seen.add(id);
    const input = { unit: +price, quantity: +count, stock: +left, member: flag === "1" };
    const result = calculate(input);
    if (status !== "OK") return assert.deepEqual(result, { status });
    const subtotal = input.unit * input.quantity;
    assert.notEqual(expected, "");
    assert.deepEqual(result, { status, subtotal, discount: subtotal - (+expected), total: +expected });
  });
}
