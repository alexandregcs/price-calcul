import type { AssetSymbol } from "@/types";

type AmountInputProps = {
  id: string;
  label: string;
  asset: AssetSymbol;
  value: string;
  onChange: (value: string) => void;
  onFocus: () => void;
};

export function AmountInput({ id, label, asset, value, onChange, onFocus }: AmountInputProps) {
  return (
    <label htmlFor={id} className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
        {label}
      </span>
      <div className="flex min-h-20 items-center rounded-lg border border-slate-200 bg-white px-4 shadow-sm transition focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-900">
        <input
          id={id}
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onFocus={onFocus}
          placeholder="0"
          className="min-w-0 flex-1 bg-transparent text-3xl font-semibold text-slate-950 outline-none placeholder:text-slate-300 dark:text-white dark:placeholder:text-slate-700 sm:text-4xl"
        />
        <span className="ml-3 shrink-0 text-sm font-semibold text-slate-400">{asset}</span>
      </div>
    </label>
  );
}
