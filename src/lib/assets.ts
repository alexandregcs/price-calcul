import type { AssetSymbol } from "@/types";

export const ASSETS: AssetSymbol[] = [
  "BTC",
  "ETH",
  "BNB",
  "SOL",
  "XRP",
  "DOGE",
  "USDT",
  "USD",
  "BRL",
];

export const CRYPTO_ASSETS: AssetSymbol[] = [
  "BTC",
  "ETH",
  "BNB",
  "SOL",
  "XRP",
  "DOGE",
  "USDT",
];

export const FIAT_ASSETS: AssetSymbol[] = ["USD", "BRL"];

export const REQUIRED_BINANCE_SYMBOLS = [
  "BTCUSDT",
  "ETHUSDT",
  "BNBUSDT",
  "SOLUSDT",
  "XRPUSDT",
  "DOGEUSDT",
  "USDTBRL",
] as const;

export const FAVORITE_PAIRS: Array<{
  from: AssetSymbol;
  to: AssetSymbol;
  label: string;
}> = [
  { from: "BTC", to: "BRL", label: "BTC/BRL" },
  { from: "BTC", to: "USD", label: "BTC/USD" },
  { from: "ETH", to: "BRL", label: "ETH/BRL" },
  { from: "SOL", to: "BRL", label: "SOL/BRL" },
  { from: "USDT", to: "BRL", label: "USDT/BRL" },
];

export function isAssetSymbol(value: string | null): value is AssetSymbol {
  return ASSETS.includes(value as AssetSymbol);
}

export function isCryptoAsset(asset: AssetSymbol): boolean {
  return CRYPTO_ASSETS.includes(asset);
}

export function isFiatAsset(asset: AssetSymbol): boolean {
  return FIAT_ASSETS.includes(asset);
}
