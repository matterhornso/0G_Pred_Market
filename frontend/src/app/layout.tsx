import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "0G Predict - Decentralized Prediction Markets",
  description: "Create and trade prediction markets on 0G Chain",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <nav className="glass sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00d4aa] to-[#4488ff] flex items-center justify-center font-bold text-black text-sm">0G</div>
            <span className="text-lg font-bold gradient-text">Predict</span>
          </a>
          <div className="flex items-center gap-6">
            <a href="/" className="text-sm text-[var(--text-secondary)] hover:text-white transition">Markets</a>
            <a href="/create" className="text-sm text-[var(--text-secondary)] hover:text-white transition">Create</a>
            <a href="/portfolio" className="text-sm text-[var(--text-secondary)] hover:text-white transition">Portfolio</a>
            <a href="/api-docs" className="text-sm text-[var(--text-secondary)] hover:text-white transition">API</a>
            <button className="btn-yes px-4 py-2 rounded-xl text-sm">Connect Wallet</button>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
