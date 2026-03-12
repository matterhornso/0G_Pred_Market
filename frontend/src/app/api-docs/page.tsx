"use client";

const ENDPOINTS = [
  { method: "GET", path: "/api/markets", desc: "List all active markets", response: '{ markets: Market[] }' },
  { method: "GET", path: "/api/markets/:id", desc: "Get market by ID with current prices", response: '{ market: Market, yesPrice: number, noPrice: number }' },
  { method: "POST", path: "/api/markets", desc: "Create a new market (requires wallet signature)", response: '{ marketId: number, txHash: string, storageHash: string }' },
  { method: "POST", path: "/api/markets/:id/buy", desc: "Place a bet on a market", response: '{ txHash: string, shares: number }' },
  { method: "GET", path: "/api/markets/:id/positions/:address", desc: "Get user position for a market", response: '{ yesShares: number, noShares: number }' },
  { method: "GET", path: "/api/storage/:hash", desc: "Retrieve market data from 0G Storage by root hash", response: '{ data: MarketData }' },
  { method: "POST", path: "/api/da/submit", desc: "Submit data blob via 0G DA Client", response: '{ requestId: string, status: string }' },
  { method: "GET", path: "/api/da/status/:requestId", desc: "Check DA submission status", response: '{ confirmed: boolean, blockNumber: number }' },
];

export default function ApiDocsPage() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold">API Documentation</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          0G Predict API — powered by 0G DA Client for data availability. All market data is stored on 0G Storage with verifiable root hashes.
        </p>
      </div>

      <div className="card p-5">
        <h3 className="text-sm font-semibold mb-2">Base Configuration</h3>
        <div className="bg-[var(--bg-secondary)] rounded-lg p-4 font-mono text-xs">
          <p><span className="text-[var(--text-secondary)]"># REST API Base URL</span></p>
          <p className="text-[#00d4aa]">https://api.0gpredict.xyz/v1</p>
          <p className="mt-2"><span className="text-[var(--text-secondary)]"># 0G DA Client (gRPC)</span></p>
          <p className="text-[#00d4aa]">grpc://da.0gpredict.xyz:51001</p>
          <p className="mt-2"><span className="text-[var(--text-secondary)]"># 0G Chain RPC</span></p>
          <p className="text-[#00d4aa]">https://evmrpc-testnet.0g.ai</p>
          <p className="mt-2"><span className="text-[var(--text-secondary)]"># 0G Storage Indexer</span></p>
          <p className="text-[#00d4aa]">https://indexer-storage-testnet-turbo.0g.ai</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {ENDPOINTS.map((ep, i) => (
          <div key={i} className="card p-5">
            <div className="flex items-center gap-3 mb-2">
              <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                ep.method === "GET" ? "bg-[#4488ff20] text-[#4488ff]" : "bg-[#00d4aa20] text-[#00d4aa]"
              }`}>{ep.method}</span>
              <code className="text-sm font-mono">{ep.path}</code>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">{ep.desc}</p>
            <div className="mt-2 bg-[var(--bg-secondary)] rounded-lg p-3">
              <p className="text-xs text-[var(--text-secondary)]">Response</p>
              <code className="text-xs font-mono text-[#00d4aa]">{ep.response}</code>
            </div>
          </div>
        ))}
      </div>

      {/* DA Integration */}
      <div className="card p-6">
        <h3 className="text-sm font-semibold mb-3">0G DA Client Integration</h3>
        <div className="bg-[var(--bg-secondary)] rounded-lg p-4 font-mono text-xs overflow-x-auto">
          <pre className="text-[var(--text-primary)]">{`// Submit market data via 0G DA
const response = await fetch('/api/da/submit', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    data: {
      marketId: 1,
      question: "Will Bitcoin hit $150K?",
      outcomes: ["Yes", "No"],
      createdAt: Date.now(),
    },
    // DA client encodes & submits to 0G DA nodes
    // Blob is erasure-coded into 3072×1024 matrix
    // BLS signature aggregation confirms availability
  }),
});

const { requestId } = await response.json();

// Poll for confirmation
const status = await fetch(\`/api/da/status/\${requestId}\`);
// { confirmed: true, blockNumber: 12345 }`}</pre>
        </div>
      </div>

      {/* 0G Storage */}
      <div className="card p-6">
        <h3 className="text-sm font-semibold mb-3">0G Storage Integration</h3>
        <div className="bg-[var(--bg-secondary)] rounded-lg p-4 font-mono text-xs overflow-x-auto">
          <pre className="text-[var(--text-primary)]">{`// Retrieve market data from 0G Storage
const response = await fetch('/api/storage/0x3a1f8b2c...');
const { data } = await response.json();

// Or directly from 0G Storage indexer:
const file = await fetch(
  'https://indexer-storage-testnet-turbo.0g.ai/file?root=0x3a1f8b2c...'
);`}</pre>
        </div>
      </div>
    </div>
  );
}
