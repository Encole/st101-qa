"use strict";

// Денежные величины передаются в целых копейках.
function calculateCart({ unit, quantity, stock, member }) {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10)
    return { status: "QTY" };
  if (!Number.isSafeInteger(stock) || stock < 0 ||
      !Number.isSafeInteger(unit) || unit <= 0 ||
      !Number.isSafeInteger(unit * quantity) || typeof member !== "boolean")
    return { status: "DATA" };
  if (quantity > stock) return { status: "STOCK" };
  const subtotal = unit * quantity;
  const discount = member && subtotal >= 300000
    ? Number((BigInt(subtotal) + 5n) / 10n)
    : 0;
  return { status: "OK", subtotal, discount, total: subtotal - discount };
}

if (typeof module !== "undefined") module.exports = calculateCart;
