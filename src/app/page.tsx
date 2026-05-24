import { ConverterCard } from "@/components/ConverterCard";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-slate-50 text-slate-950 transition-colors dark:bg-slate-950 dark:text-white">
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 sm:px-6">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-normal sm:text-5xl">Crypto Converter</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base">
            Conversor de criptomoedas em tempo real usando Binance
          </p>
        </header>

        <ConverterCard />
      </div>

      <footer className="px-4 pb-6 text-center text-xs text-slate-500 dark:text-slate-400">
        Precos fornecidos pela Binance. Conversoes aproximadas.
      </footer>
    </main>
  );
}
