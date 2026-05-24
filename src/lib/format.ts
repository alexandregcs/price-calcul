import type { AssetSymbol } from "@/types";

const FIAT_FORMATTERS: Record<"BRL" | "USD", Intl.NumberFormat> = {
  BRL: new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
  USD: new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
};

const CRYPTO_FORMATTER = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 8,
  maximumFractionDigits: 8,
});

const USDT_FORMATTER = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function parseInputAmount(value: string): number | null {
  const normalized = value.trim().replace(",", ".");
  if (normalized === "") return null;

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

function getFractionDigits(asset?: AssetSymbol): number {
  return asset === "BRL" || asset === "USD" || asset === "USDT" ? 2 : 8;
}

export function sanitizeAmountInput(value: string, asset?: AssetSymbol): string {
  const cleaned = value.replace(/[^\d.,]/g, "");
  const separatorIndex = cleaned.search(/[.,]/);

  if (separatorIndex === -1) return cleaned;

  const integerPart = cleaned.slice(0, separatorIndex).replace(/[.,]/g, "");
  const separator = cleaned[separatorIndex];
  const decimalPart = cleaned
    .slice(separatorIndex + 1)
    .replace(/[.,]/g, "")
    .slice(0, getFractionDigits(asset));

  return `${integerPart}${separator}${decimalPart}`;
}

export function formatAmount(value: number, asset: AssetSymbol): string {
  if (!Number.isFinite(value)) return "";

  if (asset === "BRL" || asset === "USD") {
    return FIAT_FORMATTERS[asset].format(value);
  }

  if (asset === "USDT") {
    return `${USDT_FORMATTER.format(value)} USDT`;
  }

  return `${CRYPTO_FORMATTER.format(value)} ${asset}`;
}

export function formatCalculatedAmount(value: number, asset: AssetSymbol): string {
  if (!Number.isFinite(value)) return "";

  const fractionDigits = getFractionDigits(asset);

  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
    useGrouping: false,
  }).format(value);
}

export function formatRate(rate: number, from: AssetSymbol, to: AssetSymbol): string {
  if (!Number.isFinite(rate) || rate <= 0) return "";
  return `1 ${from} = ${formatAmount(rate, to)}`;
}

export function formatLastUpdated(date: Date | null): string {
  if (!date) return "Ainda nao atualizado";

  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
}
