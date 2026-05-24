import { formatRate } from "@/lib/format";
import type { AssetSymbol } from "@/types";

type RateInfoProps = {
  from: AssetSymbol;
  to: AssetSymbol;
  rate: number;
  sourceSymbols: string[];
};

export function RateInfo({ from, to, rate, sourceSymbols }: RateInfoProps) {
  const rateText = formatRate(rate, from, to);

  return (
    <div className="rounded-lg bg-slate-100 px-4 py-3 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
      <p className="font-medium">{rateText || "Cotacao aguardando atualizacao"}</p>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        Fonte: Binance{sourceSymbols.length > 0 ? ` (${sourceSymbols.join(" + ")})` : ""}
      </p>
    </div>
  );
}
