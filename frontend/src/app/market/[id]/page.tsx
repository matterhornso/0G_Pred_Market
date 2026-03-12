"use client";
import { useState } from "react";
import { use } from "react";
import { SAMPLE_MARKETS } from "@/data/markets";

export default function MarketPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const m = SAMPLE_MARKETS[Number(id)];
  const [side, setSide] = useState<"yes" | "no">("yes");
  const [amount, setAmount] = useState("");

  if (!m) return <p className="text-center py-20 text-[var(--text-secondary)]">Market not found</p>;

  const noPrice = 100 - m.yesPrice;
  const price = side === "yes" ? m.yesPrice : noPrice;
  const shares = amount ? (parseFloat(amount) / (price / 100)).toFixed(2) : "0";

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Left */}
      <div className="flex-1 flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[var(--bg-hover)] flex items-center justify-center text-4xl">{m.imageEmoji}</div>
          <div>
            <h1 className="text-xl font-bold">{m.question}</h1>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--bg-hover)] text-[var(--text-secondary)]">{m.category}</span>
              <span className="text-xs text-[var(--text-secondary)]">Ends {m.endDate}</span>
              <span className="text-xs text-[var(--text-secondary)]">by {m.creator}</span>
            </div>
          </div>
        </div>

        {/* Price chart placeholder */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium">Price History</span>
            <div className="flex gap-2">
              {["1H", "1D", "1W", "1M", "ALL"].map(t => (
                <button key={t} className="text-xs px-2 py-1 rounded bg-[var(--bg-hover)] text-[var(--text-secondary)] hover:text-white">{t}</button>
              ))}
            </div>
          </div>
          <div className="h-48 flex items-center justify-center border border-dashed border-[var(--border)] rounded-xl">
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text">{m.yesPrice}¢</div>
              <div className="text-xs text-[var(--text-secondary)] mt-1">Current Yes Price</div>
            </div>
          </div>
        </div>

        {/* Market Info */}
        <div className="card p-6 flex flex-col gap-4">
          <h3 className="text-sm font-semibold">Market Details</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-[var(--text-secondary)] text-xs">Total Volume</p>
              <p className="font-semibold">{m.volume}</p>
            </div>
            <div>
              <p className="text-[var(--text-secondary)] text-xs">Liquidity</p>
              <p className="font-semibold">${(parseFloat(m.volume.replace(/[$,KM]/g, "")) * 0.3).toFixed(0)}K</p>
            </div>
            <div>
              <p className="text-[var(--text-secondary)] text-xs">0G Storage Hash</p>
              <p className="font-mono text-xs truncate text-[var(--accent-blue)]">{m.storageHash}</p>
            </div>
            <div>
              <p className="text-[var(--text-secondary)] text-xs">Resolution</p>
              <p className="font-semibold">Oracle / Admin</p>
            </div>
          </div>
        </div>

        {/* Volume threshold warning */}
        <div className="card p-4 border-[#ff444640]">
          <div className="flex items-center gap-2">
            <span className="text-lg">⚠️</span>
            <div>
              <p className="text-sm font-medium">Volume Threshold</p>
              <p className="text-xs text-[var(--text-secondary)]">
                This market must reach $10,000 in volume within 24h of creation or the creator gets a 24h market-creation ban.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right - Trading panel */}
      <div className="w-full lg:w-[380px] shrink-0">
        <div className="card p-6 flex flex-col gap-5 sticky top-24">
          <h3 className="text-sm font-semibold">Place a Trade</h3>

          {/* Side toggle */}
          <div className="flex rounded-xl overflow-hidden border border-[var(--border)]">
            <button
              onClick={() => setSide("yes")}
              className={`flex-1 py-3 text-sm font-semibold transition ${
                side === "yes" ? "bg-[#00d4aa] text-black" : "bg-[var(--bg-hover)] text-[var(--text-secondary)]"
              }`}
            >
              Yes {m.yesPrice}¢
            </button>
            <button
              onClick={() => setSide("no")}
              className={`flex-1 py-3 text-sm font-semibold transition ${
                side === "no" ? "bg-[#ff4466] text-white" : "bg-[var(--bg-hover)] text-[var(--text-secondary)]"
              }`}
            >
              No {noPrice}¢
            </button>
          </div>

          {/* Amount */}
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1 block">Amount (0G)</label>
            <input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              className="w-full text-lg font-semibold"
            />
            <div className="flex gap-2 mt-2">
              {["0.1", "0.5", "1", "5"].map(v => (
                <button key={v} onClick={() => setAmount(v)} className="flex-1 text-xs py-1.5 rounded-lg bg-[var(--bg-hover)] text-[var(--text-secondary)] hover:text-white transition">{v}</button>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[var(--text-secondary)]">Avg Price</span>
              <span>{price}¢</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-secondary)]">Est. Shares</span>
              <span>{shares}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-secondary)]">Potential Return</span>
              <span className="text-[#00d4aa] font-semibold">
                {amount ? `${((parseFloat(shares) * 1 - parseFloat(amount))).toFixed(2)} 0G` : "—"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-secondary)]">Fee (2%)</span>
              <span>{amount ? (parseFloat(amount) * 0.02).toFixed(4) : "0"} 0G</span>
            </div>
          </div>

          <button className={`w-full py-3 rounded-xl font-semibold text-sm ${side === "yes" ? "btn-yes" : "btn-no"}`}>
            Buy {side === "yes" ? "Yes" : "No"}
          </button>

          <p className="text-[10px] text-[var(--text-secondary)] text-center">
            Powered by 0G Chain · Data stored on 0G Storage
          </p>
        </div>
      </div>
    </div>
  );
}
