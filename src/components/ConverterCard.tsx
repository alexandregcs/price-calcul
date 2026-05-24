"use client";

import { useEffect, useMemo, useState } from "react";

import { AmountInput } from "@/components/AmountInput";
import { CurrencySelect } from "@/components/CurrencySelect";
import { RateInfo } from "@/components/RateInfo";
import { StatusBar } from "@/components/StatusBar";
import { FAVORITE_PAIRS, isAssetSymbol } from "@/lib/assets";
import { calculateRate } from "@/lib/conversion";
import { formatCalculatedAmount, parseInputAmount, sanitizeAmountInput } from "@/lib/format";
import { getDefaultPreferences, loadPreferences, savePreferences } from "@/lib/storage";
import { useAutoRefresh } from "@/lib/useAutoRefresh";
import type { ActiveField, AssetSymbol } from "@/types";

const QUICK_VALUES = ["1", "10", "100", "1000"];

function calculateTargetValue(
  value: string,
  rate: number,
  direction: ActiveField,
  targetAsset: AssetSymbol,
): string {
  const amount = parseInputAmount(value);
  if (amount === null || !Number.isFinite(rate) || rate <= 0) return "";

  const converted = direction === "from" ? amount * rate : amount / rate;
  return formatCalculatedAmount(converted, targetAsset);
}

export function ConverterCard() {
  const defaults = getDefaultPreferences();
  const [fromAsset, setFromAsset] = useState<AssetSymbol>(defaults.fromAsset);
  const [toAsset, setToAsset] = useState<AssetSymbol>(defaults.toAsset);
  const [fromValue, setFromValue] = useState(defaults.inputValue);
  const [toValue, setToValue] = useState("");
  const [activeField, setActiveField] = useState<ActiveField>(defaults.activeField);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [hydrated, setHydrated] = useState(false);

  const { prices, loading, refreshing, error: refreshError, lastUpdated, refresh } = useAutoRefresh();

  const conversion = useMemo(
    () => calculateRate(fromAsset, toAsset, prices),
    [fromAsset, prices, toAsset],
  );

  const rate = conversion.error ? 0 : conversion.rate;

  useEffect(() => {
    const preferences = loadPreferences();
    const params = new URLSearchParams(window.location.search);
    const urlFrom = params.get("from");
    const urlTo = params.get("to");
    const urlAmount = params.get("amount");

    const nextFrom = isAssetSymbol(urlFrom) ? urlFrom : preferences.fromAsset;
    const nextTo = isAssetSymbol(urlTo) ? urlTo : preferences.toAsset;
    const nextValue = urlAmount ? sanitizeAmountInput(urlAmount, nextFrom) : preferences.inputValue;

    setFromAsset(nextFrom);
    setToAsset(nextTo);
    setActiveField(urlAmount ? "from" : preferences.activeField);
    setFromValue(urlAmount || preferences.activeField === "from" ? nextValue : "");
    setToValue(!urlAmount && preferences.activeField === "to" ? nextValue : "");

    const storedTheme = window.localStorage.getItem("crypto-converter-theme");
    if (storedTheme === "dark" || storedTheme === "light") {
      setTheme(storedTheme);
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("crypto-converter-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (activeField === "from") {
      setToValue(calculateTargetValue(fromValue, rate, "from", toAsset));
    } else {
      setFromValue(calculateTargetValue(toValue, rate, "to", fromAsset));
    }
  }, [activeField, fromAsset, fromValue, rate, toAsset, toValue]);

  useEffect(() => {
    if (!hydrated) return;

    savePreferences({
      fromAsset,
      toAsset,
      activeField,
      inputValue: activeField === "from" ? fromValue : toValue,
    });

    const params = new URLSearchParams({
      from: fromAsset,
      to: toAsset,
      amount: activeField === "from" ? fromValue : toValue,
    });
    window.history.replaceState(null, "", `/?${params.toString()}`);
  }, [activeField, fromAsset, fromValue, hydrated, toAsset, toValue]);

  function handleFromValueChange(value: string) {
    const sanitized = sanitizeAmountInput(value, fromAsset);
    setActiveField("from");
    setFromValue(sanitized);
  }

  function handleToValueChange(value: string) {
    const sanitized = sanitizeAmountInput(value, toAsset);
    setActiveField("to");
    setToValue(sanitized);
  }

  function handleSwap() {
    setFromAsset(toAsset);
    setToAsset(fromAsset);
    setFromValue(toValue);
    setToValue(fromValue);
  }

  function handleQuickValue(value: string) {
    if (activeField === "from") {
      setFromValue(value);
    } else {
      setToValue(value);
    }
  }

  function handleFavorite(from: AssetSymbol, to: AssetSymbol) {
    setFromAsset(from);
    setToAsset(to);
    setActiveField("from");
    if (!fromValue && toValue) {
      setFromValue(toValue);
      setToValue("");
    }
  }

  const visibleError = refreshError ?? conversion.error ?? null;

  return (
    <section className="mx-auto w-full max-w-2xl">
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        {FAVORITE_PAIRS.map((pair) => (
          <button
            key={pair.label}
            type="button"
            onClick={() => handleFavorite(pair.from, pair.to)}
            className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {pair.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-950 dark:shadow-black/20 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-[1fr_8.5rem]">
          <AmountInput
            id="from-amount"
            label="Valor de origem"
            asset={fromAsset}
            value={fromValue}
            onChange={handleFromValueChange}
            onFocus={() => setActiveField("from")}
          />
          <CurrencySelect label="Origem" value={fromAsset} onChange={setFromAsset} />
        </div>

        <div className="my-4 flex items-center justify-center">
          <button
            type="button"
            onClick={handleSwap}
            aria-label="Inverter par"
            title="Inverter par"
            className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-slate-50 text-xl font-semibold text-slate-700 transition hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-emerald-950"
          >
            ⇅
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-[1fr_8.5rem]">
          <AmountInput
            id="to-amount"
            label="Valor convertido"
            asset={toAsset}
            value={toValue}
            onChange={handleToValueChange}
            onFocus={() => setActiveField("to")}
          />
          <CurrencySelect label="Destino" value={toAsset} onChange={setToAsset} />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {QUICK_VALUES.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => handleQuickValue(value)}
              className="h-9 min-w-16 rounded-lg bg-slate-100 px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {value}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-4">
          {loading && !lastUpdated ? (
            <div className="h-16 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800" />
          ) : (
            <RateInfo from={fromAsset} to={toAsset} rate={rate} sourceSymbols={conversion.sourceSymbols} />
          )}

          <StatusBar loading={loading} refreshing={refreshing} error={visibleError} lastUpdated={lastUpdated} />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => void refresh()}
              disabled={refreshing}
              className="h-11 rounded-lg bg-emerald-600 px-5 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {refreshing ? "Atualizando..." : "Atualizar"}
            </button>
            <button
              type="button"
              onClick={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
              className="h-11 rounded-lg border border-slate-200 px-5 text-sm font-bold text-slate-700 transition hover:border-slate-300 dark:border-slate-700 dark:text-slate-200"
            >
              {theme === "light" ? "Tema escuro" : "Tema claro"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
