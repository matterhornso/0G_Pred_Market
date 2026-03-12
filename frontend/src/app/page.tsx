"use client";
import { useState } from "react";
import { SAMPLE_MARKETS, CATEGORIES, Market } from "@/data/markets";

function MarketCard({ m }: { m: Market }) {
  const noPrice = 100 - m.yesPrice;
  return (
    <a href={`/market/${m.id}`} className="card p-5 flex flex-col gap-4 cursor-pointer">
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 rounded-xl bg-[var(--bg-hover)] flex items-center justify-center text-2xl shrink-0">{m.imageEmoji}</div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium leading-snug line-clamp-2">{m.question}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--bg-hover)] text-[var(--text-secondary)]">{m.category}</span>
            <span className="text-xs text-[var(--text-secondary)]">{m.endDate}</span>
          </div>
        </div>
      </div>
      <div className="progress-bar">
        <div className="progress-fill bg-gradient-to-r from-[#00d4aa] to-[#4488ff]" style={{ width: `${m.yesPrice}%` }} />
      </div>
      <div className="flex items-center justify-between">
        <div className="flex gap-3">
          <button className="btn-yes px-4 py-1.5 rounded-lg text-xs" onClick={e => e.preventDefault()}>Yes {m.yesPrice}¢</button>
          <button className="btn-no px-4 py-1.5 rounded-lg text-xs" onClick={e => e.preventDefault()}>No {noPrice}¢</button>
        </div>
        <span className="text-xs text-[var(--text-secondary)]">Vol {m.volume}</span>
      </div>
    </a>
  );
}

function FeaturedCard({ m }: { m: Market }) {
  const noPrice = 100 - m.yesPrice;
  return (
    <a href={`/market/${m.id}`} className="card p-6 flex flex-col gap-4 cursor-pointer relative overflow-hidden min-w-[320px]">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#00d4aa10] to-transparent rounded-bl-full" />
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#00d4aa20] text-[#00d4aa]">TRENDING</span>
        <span className="text-xs text-[var(--text-secondary)]">{m.volume} volume</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-[var(--bg-hover)] flex items-center justify-center text-3xl">{m.imageEmoji}</div>
        <p className="text-base font-semibold leading-snug flex-1">{m.question}</p>
      </div>
      <div className="progress-bar">
        <div className="progress-fill bg-gradient-to-r from-[#00d4aa] to-[#4488ff]" style={{ width: `${m.yesPrice}%` }} />
      </div>
      <div className="flex items-center justify-between">
        <div className="flex gap-3">
          <button className="btn-yes px-5 py-2 rounded-xl text-sm" onClick={e => e.preventDefault()}>Yes {m.yesPrice}¢</button>
          <button className="btn-no px-5 py-2 rounded-xl text-sm" onClick={e => e.preventDefault()}>No {noPrice}¢</button>
        </div>
        <span className="text-sm text-[var(--text-secondary)]">{m.endDate}</span>
      </div>
    </a>
  );
}

export default function HomePage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"volume" | "newest" | "ending">("volume");

  const featured = SAMPLE_MARKETS.filter(m => m.featured);
  const filtered = SAMPLE_MARKETS.filter(m => {
    if (category !== "All" && m.category !== category) return false;
    if (search && !m.question.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="flex flex-col gap-8">
      {/* Hero */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">
          Predict the future on <span className="gradient-text">0G Chain</span>
        </h1>
        <p className="text-[var(--text-secondary)] text-sm">Trade on outcomes of real-world events. Create markets anyone can bet on — but if yours doesn't hit $10K volume in 24h, you're benched for a day.</p>
      </div>

      {/* Stats bar */}
      <div className="flex gap-6">
        {[
          { label: "Total Markets", value: "20" },
          { label: "Total Volume", value: "$31.2M" },
          { label: "Active Traders", value: "8,421" },
          { label: "Stored on 0G", value: "20 markets" },
        ].map(s => (
          <div key={s.label} className="card px-5 py-3 flex-1 text-center">
            <p className="text-lg font-bold gradient-text">{s.value}</p>
            <p className="text-xs text-[var(--text-secondary)]">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Featured */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Trending Markets</h2>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {featured.map(m => <FeaturedCard key={m.id} m={m} />)}
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 flex-wrap">
        <input
          placeholder="Search markets..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-64 text-sm"
        />
        <div className="flex gap-2">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                category === c
                  ? "bg-[var(--accent-blue)] text-white"
                  : "bg-[var(--bg-hover)] text-[var(--text-secondary)] hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <select value={sort} onChange={e => setSort(e.target.value as typeof sort)} className="text-xs ml-auto">
          <option value="volume">Highest Volume</option>
          <option value="newest">Newest</option>
          <option value="ending">Ending Soon</option>
        </select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(m => <MarketCard key={m.id} m={m} />)}
      </div>
      {filtered.length === 0 && (
        <p className="text-center text-[var(--text-secondary)] py-12">No markets found.</p>
      )}
    </div>
  );
}
