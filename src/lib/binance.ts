import { REQUIRED_BINANCE_SYMBOLS } from "@/lib/assets";
import type { PriceMap } from "@/types";

type BinanceTicker = {
  symbol: string;
  price: string;
};

const BINANCE_PRICE_URL = "https://api.binance.com/api/v3/ticker/price";

export async function fetchBinancePrices(): Promise<PriceMap> {
  let response: Response;

  try {
    response = await fetch(BINANCE_PRICE_URL, { cache: "no-store" });
  } catch {
    throw new Error("Nao foi possivel conectar a Binance. Verifique sua internet e tente novamente.");
  }

  if (!response.ok) {
    throw new Error("A Binance nao respondeu corretamente. Tente atualizar em instantes.");
  }

  let payload: BinanceTicker[];

  try {
    payload = (await response.json()) as BinanceTicker[];
  } catch {
    throw new Error("Resposta inesperada da Binance.");
  }

  const required = new Set<string>(REQUIRED_BINANCE_SYMBOLS);
  const prices: PriceMap = {};

  for (const ticker of payload) {
    if (!required.has(ticker.symbol)) continue;

    const price = Number(ticker.price);
    if (Number.isFinite(price) && price > 0) {
      prices[ticker.symbol] = price;
    }
  }

  const missingSymbols = REQUIRED_BINANCE_SYMBOLS.filter((symbol) => !prices[symbol]);
  if (missingSymbols.length > 0) {
    throw new Error(`Par indisponivel na Binance: ${missingSymbols.join(", ")}.`);
  }

  return prices;
}
