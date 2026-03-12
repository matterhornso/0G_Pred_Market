"use client";
import { useState } from "react";
import { CATEGORIES } from "@/data/markets";

export default function CreatePage() {
  const [question, setQuestion] = useState("");
  const [category, setCategory] = useState("Crypto");
  const [duration, setDuration] = useState("7");

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold">Create a Market</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Anyone can create a market. But if it doesn't hit <span className="text-[#ff4466] font-semibold">$10,000 in volume within 24 hours</span>, you'll be banned from creating markets for 24 hours.
        </p>
      </div>

      {/* Warning */}
      <div className="card p-4 border-[#ff444640] bg-[#ff440508]">
        <div className="flex items-start gap-3">
          <span className="text-2xl">🔥</span>
          <div>
            <p className="text-sm font-semibold text-[#ff4466]">High Stakes Market Creation</p>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              Create markets people actually want to bet on. Low-quality or niche markets that fail the volume threshold will result in a temporary ban. Think big, think viral.
            </p>
          </div>
        </div>
      </div>

      <div className="card p-6 flex flex-col gap-5">
        <div>
          <label className="text-xs text-[var(--text-secondary)] mb-1 block">Question</label>
          <input
            placeholder='e.g., "Will Bitcoin hit $200K by end of 2026?"'
            value={question}
            onChange={e => setQuestion(e.target.value)}
            className="w-full"
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="text-xs text-[var(--text-secondary)] mb-1 block">Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)} className="w-full">
              {CATEGORIES.filter(c => c !== "All").map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label className="text-xs text-[var(--text-secondary)] mb-1 block">Duration (days)</label>
            <input type="number" value={duration} onChange={e => setDuration(e.target.value)} min="1" max="90" className="w-full" />
          </div>
        </div>

        <div className="card p-4 bg-[var(--bg-secondary)]">
          <p className="text-xs text-[var(--text-secondary)]">Preview</p>
          <p className="text-sm font-medium mt-1">{question || "Your question will appear here..."}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--bg-hover)]">{category}</span>
            <span className="text-xs text-[var(--text-secondary)]">Ends in {duration} days</span>
          </div>
        </div>

        <button className="btn-yes w-full py-3 rounded-xl font-semibold text-sm">
          Create Market
        </button>

        <p className="text-[10px] text-center text-[var(--text-secondary)]">
          Market data will be stored on 0G Storage. Smart contract on 0G Chain (Galileo testnet).
        </p>
      </div>
    </div>
  );
}
