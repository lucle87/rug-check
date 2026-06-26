import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rug Check - on-chain token safety for EVM meme coins",
  description: "GO/CAUTION/DANGER verdict for EVM tokens (ETH, BNB, Base) read on-chain. Pay-per-call via MPP.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#0c0a08", color: "#eee6da", fontFamily: "ui-sans-serif, system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
