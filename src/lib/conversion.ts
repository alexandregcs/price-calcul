import { isCryptoAsset } from "@/lib/assets";
import type { AssetSymbol, ConversionResult, PriceMap } from "@/types";

function usdtSymbol(asset: AssetSymbol): string {
  return `${asset}USDT`;
}

function getPrice(prices: PriceMap, symbol: string): number | undefined {
  const value = prices[symbol];
  return Number.isFinite(value) && value > 0 ? value : undefined;
}

function missingSymbol(symbol: string): ConversionResult {
  return {
    rate: 0,
    sourceSymbols: [symbol],
    error: `Cotacao indisponivel para ${symbol}.`,
  };
}

function requirePrice(prices: PriceMap, symbol: string): number | ConversionResult {
  const price = getPrice(prices, symbol);
  return price ?? missingSymbol(symbol);
}

export function calculateRate(
  from: AssetSymbol,
  to: AssetSymbol,
  prices: PriceMap,
): ConversionResult {
  if (from === to) {
    return { rate: 1, sourceSymbols: [] };
  }

  const usdtBrl = requirePrice(prices, "USDTBRL");
  const hasUsdtBrl = typeof usdtBrl === "number";

  if (from === "USD" && to === "USDT") {
    return { rate: 1, sourceSymbols: [] };
  }

  if (from === "USDT" && to === "USD") {
    return { rate: 1, sourceSymbols: [] };
  }

  if ((from === "USD" || from === "USDT") && to === "BRL") {
    return hasUsdtBrl ? { rate: usdtBrl, sourceSymbols: ["USDTBRL"] } : usdtBrl;
  }

  if (from === "BRL" && (to === "USD" || to === "USDT")) {
    return hasUsdtBrl ? { rate: 1 / usdtBrl, sourceSymbols: ["USDTBRL"] } : usdtBrl;
  }

  if (isCryptoAsset(from) && to === "USD") {
    const symbol = usdtSymbol(from);
    const price = from === "USDT" ? 1 : requirePrice(prices, symbol);
    return typeof price === "number" ? { rate: price, sourceSymbols: from === "USDT" ? [] : [symbol] } : price;
  }

  if (from === "USD" && isCryptoAsset(to)) {
    const symbol = usdtSymbol(to);
    const price = to === "USDT" ? 1 : requirePrice(prices, symbol);
    return typeof price === "number" ? { rate: 1 / price, sourceSymbols: to === "USDT" ? [] : [symbol] } : price;
  }

  if (isCryptoAsset(from) && to === "BRL") {
    const symbol = from === "USDT" ? "USDTBRL" : usdtSymbol(from);
    if (!hasUsdtBrl) return usdtBrl;
    if (from === "USDT") return { rate: usdtBrl, sourceSymbols: ["USDTBRL"] };

    const price = requirePrice(prices, symbol);
    return typeof price === "number"
      ? { rate: price * usdtBrl, sourceSymbols: [symbol, "USDTBRL"] }
      : price;
  }

  if (from === "BRL" && isCryptoAsset(to)) {
    const symbol = to === "USDT" ? "USDTBRL" : usdtSymbol(to);
    if (!hasUsdtBrl) return usdtBrl;
    if (to === "USDT") return { rate: 1 / usdtBrl, sourceSymbols: ["USDTBRL"] };

    const price = requirePrice(prices, symbol);
    return typeof price === "number"
      ? { rate: 1 / (price * usdtBrl), sourceSymbols: [symbol, "USDTBRL"] }
      : price;
  }

  if (isCryptoAsset(from) && isCryptoAsset(to)) {
    const fromSymbol = from === "USDT" ? "" : usdtSymbol(from);
    const toSymbol = to === "USDT" ? "" : usdtSymbol(to);
    const fromPrice = from === "USDT" ? 1 : requirePrice(prices, fromSymbol);
    if (typeof fromPrice !== "number") return fromPrice;

    const toPrice = to === "USDT" ? 1 : requirePrice(prices, toSymbol);
    if (typeof toPrice !== "number") return toPrice;

    return {
      rate: fromPrice / toPrice,
      sourceSymbols: [fromSymbol, toSymbol].filter(Boolean),
    };
  }

  return {
    rate: 0,
    sourceSymbols: [],
    error: `Conversao de ${from} para ${to} nao suportada.`,
  };
}

export function convertAmount(amount: string, rate: number): string {
  const normalized = amount.trim().replace(",", ".");
  if (normalized === "") return "";

  const parsed = Number(normalized);
  if (!Number.isFinite(parsed) || !Number.isFinite(rate) || rate <= 0) return "";

  return String(parsed * rate);
}
