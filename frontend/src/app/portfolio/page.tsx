"use client";

const MOCK_POSITIONS = [
  { question: "Will Bitcoin hit $150K by end of 2026?", side: "Yes", shares: 42.5, avgPrice: 58, currentPrice: 62, pnl: "+1.70" },
  { question: "Will Trump win 2028 presidential election?", side: "No", shares: 100, avgPrice: 65, currentPrice: 69, pnl: "+4.00" },
  { question: "Will GTA 6 sell 50M copies in first month?", side: "Yes", shares: 20, avgPrice: 70, currentPrice: 73, pnl: "+0.60" },
];

export default function PortfolioPage() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-2xl font-bold">Portfolio</h1>

      <div className="flex gap-4">
        {[
          { label: "Total Value", value: "$324.50" },
          { label: "Open Positions", value: "3" },
          { label: "Lifetime P&L", value: "+$42.80", color: "#00d4aa" },
        ].map(s => (
          <div key={s.label} className="card px-5 py-4 flex-1">
            <p className="text-xs text-[var(--text-secondary)]">{s.label}</p>
            <p className="text-xl font-bold mt-1" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]">
              <th className="text-left p-4 text-xs text-[var(--text-secondary)] font-medium">Market</th>
              <th className="text-center p-4 text-xs text-[var(--text-secondary)] font-medium">Side</th>
              <th className="text-right p-4 text-xs text-[var(--text-secondary)] font-medium">Shares</th>
              <th className="text-right p-4 text-xs text-[var(--text-secondary)] font-medium">Avg Price</th>
              <th className="text-right p-4 text-xs text-[var(--text-secondary)] font-medium">Current</th>
              <th className="text-right p-4 text-xs text-[var(--text-secondary)] font-medium">P&L</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_POSITIONS.map((p, i) => (
              <tr key={i} className="border-b border-[var(--border)] hover:bg-[var(--bg-hover)] transition">
                <td className="p-4 max-w-[300px] truncate">{p.question}</td>
                <td className="p-4 text-center">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                    p.side === "Yes" ? "bg-[#00d4aa20] text-[#00d4aa]" : "bg-[#ff446620] text-[#ff4466]"
                  }`}>{p.side}</span>
                </td>
                <td className="p-4 text-right">{p.shares}</td>
                <td className="p-4 text-right">{p.avgPrice}¢</td>
                <td className="p-4 text-right">{p.currentPrice}¢</td>
                <td className="p-4 text-right text-[#00d4aa] font-semibold">{p.pnl} 0G</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-[var(--text-secondary)] text-center">Connect wallet to see your real positions</p>
    </div>
  );
}
