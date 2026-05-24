export type AssetSymbol =
  | "BTC"
  | "ETH"
  | "BNB"
  | "SOL"
  | "XRP"
  | "DOGE"
  | "USDT"
  | "USD"
  | "BRL";

export type PriceMap = Record<string, number>;

export type ConversionResult = {
  rate: number;
  sourceSymbols: string[];
  error?: string;
};

export type ActiveField = "from" | "to";

export type StoredPreferences = {
  fromAsset: AssetSymbol;
  toAsset: AssetSymbol;
  inputValue: string;
  activeField: ActiveField;
};
