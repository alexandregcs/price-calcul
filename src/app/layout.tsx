import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Crypto Converter",
  description: "Conversor de criptomoedas em tempo real usando Binance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
