import { formatLastUpdated } from "@/lib/format";

type StatusBarProps = {
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  lastUpdated: Date | null;
};

export function StatusBar({ loading, refreshing, error, lastUpdated }: StatusBarProps) {
  const statusLabel = error ? "Erro ao atualizar" : refreshing ? "Atualizando..." : loading ? "Carregando..." : "Online";

  return (
    <div className="flex flex-col gap-2 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        <span
          className={`h-2.5 w-2.5 rounded-full ${
            error ? "bg-rose-500" : refreshing || loading ? "bg-amber-400" : "bg-emerald-500"
          }`}
        />
        <span>{statusLabel}</span>
      </div>
      <span>Ultima atualizacao: {formatLastUpdated(lastUpdated)}</span>
      {error ? <p className="text-rose-600 dark:text-rose-300">{error}</p> : null}
    </div>
  );
}
