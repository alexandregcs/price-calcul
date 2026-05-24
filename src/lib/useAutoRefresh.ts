"use client";

import { useCallback, useEffect, useState } from "react";

import { fetchBinancePrices } from "@/lib/binance";
import type { PriceMap } from "@/types";

type AutoRefreshState = {
  prices: PriceMap;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  lastUpdated: Date | null;
  refresh: () => Promise<void>;
};

export function useAutoRefresh(intervalMs = 5000): AutoRefreshState {
  const [prices, setPrices] = useState<PriceMap>({});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const nextPrices = await fetchBinancePrices();
      setPrices(nextPrices);
      setLastUpdated(new Date());
      setError(null);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Erro inesperado ao atualizar cotacoes.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const intervalId = window.setInterval(() => {
      void refresh();
    }, intervalMs);

    return () => window.clearInterval(intervalId);
  }, [intervalMs, refresh]);

  return { prices, loading, refreshing, error, lastUpdated, refresh };
}
