import type { AssetSymbol } from "@/types";

const FIAT_FORMATTERS: Record<"BRL" | "USD", Intl.NumberFormat> = {
  BRL: new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 2,
  }),
  USD: new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }),
};

const CRYPTO_FORMATTER = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 8,
});

export function parseInputAmount(value: string): number | null {
  const normalized = value.trim().replace(",", ".");
  if (normalized === "") return null;

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

export function sanitizeAmountInput(value: string): string {
  return value.replace(/[^\d.,]/g, "");
}

export function formatAmount(value: number, asset: AssetSymbol): string {
  if (!Number.isFinite(value)) return "";

  if (asset === "BRL" || asset === "USD") {
    return FIAT_FORMATTERS[asset].format(value);
  }

  return `${CRYPTO_FORMATTER.format(value)} ${asset}`;
}

export function formatEditableAmount(value: string): string {
  const parsed = parseInputAmount(value);
  if (parsed === null) return "";

  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 8,
    useGrouping: false,
  }).format(parsed);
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
