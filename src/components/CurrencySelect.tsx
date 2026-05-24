import { ASSETS } from "@/lib/assets";
import type { AssetSymbol } from "@/types";

type CurrencySelectProps = {
  label: string;
  value: AssetSymbol;
  onChange: (asset: AssetSymbol) => void;
};

export function CurrencySelect({ label, value, onChange }: CurrencySelectProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as AssetSymbol)}
        className="h-12 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
      >
        {ASSETS.map((asset) => (
          <option key={asset} value={asset}>
            {asset}
          </option>
        ))}
      </select>
    </label>
  );
}
