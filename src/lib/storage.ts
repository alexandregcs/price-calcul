import { isAssetSymbol } from "@/lib/assets";
import type { ActiveField, AssetSymbol, StoredPreferences } from "@/types";

const STORAGE_KEY = "crypto-converter-preferences";

const DEFAULT_PREFERENCES: StoredPreferences = {
  fromAsset: "BTC",
  toAsset: "BRL",
  inputValue: "1",
  activeField: "from",
};

function isActiveField(value: unknown): value is ActiveField {
  return value === "from" || value === "to";
}

export function getDefaultPreferences(): StoredPreferences {
  return DEFAULT_PREFERENCES;
}

export function loadPreferences(): StoredPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;

    const parsed = JSON.parse(raw) as Partial<StoredPreferences>;
    const parsedFromAsset = parsed.fromAsset ?? null;
    const parsedToAsset = parsed.toAsset ?? null;
    const fromAsset: AssetSymbol = isAssetSymbol(parsedFromAsset)
      ? parsedFromAsset
      : DEFAULT_PREFERENCES.fromAsset;
    const toAsset: AssetSymbol = isAssetSymbol(parsedToAsset)
      ? parsedToAsset
      : DEFAULT_PREFERENCES.toAsset;

    return {
      fromAsset,
      toAsset,
      inputValue: typeof parsed.inputValue === "string" ? parsed.inputValue : DEFAULT_PREFERENCES.inputValue,
      activeField: isActiveField(parsed.activeField) ? parsed.activeField : DEFAULT_PREFERENCES.activeField,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(preferences: StoredPreferences): void {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
}
