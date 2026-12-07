import type { MoneyV2 } from "./types";

export function formatMoney(money: MoneyV2 | null | undefined): string {
  if (!money) return "";
  const amount = Number.parseFloat(money.amount);
  if (Number.isNaN(amount)) return money.amount;

  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: money.currencyCode || "INR",
      maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
    }).format(amount);
  } catch {
    return `${money.currencyCode} ${amount.toFixed(2)}`;
  }
}
