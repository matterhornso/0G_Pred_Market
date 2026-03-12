import { ZgFile, Indexer } from "@0gfoundation/0g-ts-sdk";
import { ethers } from "ethers";
import fs from "fs";
import path from "path";
import os from "os";

const PRIVATE_KEY = process.env.PRIVATE_KEY;
if (!PRIVATE_KEY) { console.error("Set PRIVATE_KEY env var"); process.exit(1); }

const RPC = "https://evmrpc-testnet.0g.ai";
const INDEXER = "https://indexer-storage-testnet-turbo.0g.ai";

const MARKETS = [
  { id: 0, question: "Will Bitcoin hit $150K by end of 2026?", category: "Crypto", creator: "0x7a3B...f91d", yesPrice: 62, volume: 2400000, endDate: "2026-12-31" },
  { id: 1, question: "Will Ethereum ETF surpass $50B AUM in 2026?", category: "Crypto", creator: "0x2eF1...8a3c", yesPrice: 45, volume: 1800000, endDate: "2026-12-31" },
  { id: 2, question: "Will AI replace 10% of coding jobs by 2027?", category: "Tech", creator: "0x9bC4...2d7e", yesPrice: 38, volume: 890000, endDate: "2027-01-01" },
  { id: 3, question: "Will Trump win 2028 presidential election?", category: "Politics", creator: "0x1dA8...5f2b", yesPrice: 31, volume: 5100000, endDate: "2028-11-05" },
  { id: 4, question: "Will SpaceX land humans on Mars before 2030?", category: "Science", creator: "0x4fE2...9c1a", yesPrice: 18, volume: 3200000, endDate: "2029-12-31" },
  { id: 5, question: "Will the Fed cut rates below 3% in 2026?", category: "Finance", creator: "0x8aB5...3e4d", yesPrice: 55, volume: 1100000, endDate: "2026-12-31" },
  { id: 6, question: "Will Apple release AR glasses in 2026?", category: "Tech", creator: "0x3cD9...7b2f", yesPrice: 42, volume: 720000, endDate: "2026-12-31" },
  { id: 7, question: "Will Solana flip Ethereum in TVL?", category: "Crypto", creator: "0x6eA1...4d8c", yesPrice: 12, volume: 440000, endDate: "2026-06-30" },
  { id: 8, question: "Will there be a ceasefire in Ukraine by end of 2026?", category: "Politics", creator: "0x5bF3...1a9e", yesPrice: 67, volume: 2900000, endDate: "2026-12-31" },
  { id: 9, question: "Will GTA 6 sell 50M copies in first month?", category: "Entertainment", creator: "0x2aE7...8c5f", yesPrice: 73, volume: 1500000, endDate: "2026-03-31" },
  { id: 10, question: "Will 0G Chain reach $1B TVL in 2026?", category: "Crypto", creator: "0x9dC2...6f3a", yesPrice: 28, volume: 340000, endDate: "2026-12-31" },
  { id: 11, question: "Will global temperatures rise 1.5C above pre-industrial by 2027?", category: "Science", creator: "0x7fB4...2e8d", yesPrice: 81, volume: 610000, endDate: "2027-12-31" },
  { id: 12, question: "Will Netflix stock hit $1000?", category: "Finance", creator: "0x1eA6...9d4b", yesPrice: 35, volume: 280000, endDate: "2026-12-31" },
  { id: 13, question: "Will a country adopt Bitcoin as legal tender in 2026?", category: "Crypto", creator: "0x4bD8...1c7e", yesPrice: 48, volume: 920000, endDate: "2026-12-31" },
  { id: 14, question: "Will OpenAI release GPT-5 before July 2026?", category: "Tech", creator: "0x8cF1...5a2d", yesPrice: 71, volume: 1300000, endDate: "2026-07-01" },
  { id: 15, question: "Will the S&P 500 reach 7000 in 2026?", category: "Finance", creator: "0x5eA3...8d1f", yesPrice: 44, volume: 2100000, endDate: "2026-12-31" },
  { id: 16, question: "Will China invade Taiwan before 2028?", category: "Politics", creator: "0x3aB7...6c9e", yesPrice: 8, volume: 4700000, endDate: "2027-12-31" },
  { id: 17, question: "Will a memecoin reach $100B market cap?", category: "Crypto", creator: "0x6dC5...3a8f", yesPrice: 22, volume: 560000, endDate: "2026-12-31" },
  { id: 18, question: "Will nuclear fusion achieve net energy gain commercially?", category: "Science", creator: "0x2fE9...7b4a", yesPrice: 15, volume: 380000, endDate: "2028-12-31" },
  { id: 19, question: "Will Lionel Messi win another Ballon d'Or?", category: "Sports", creator: "0x8aD2...4e1c", yesPrice: 9, volume: 210000, endDate: "2026-12-15" },
];

async function main() {
  const provider = new ethers.JsonRpcProvider(RPC);
  const signer = new ethers.Wallet(PRIVATE_KEY, provider);
  const indexer = new Indexer(INDEXER);

  console.log("Wallet:", signer.address);
  const balance = await provider.getBalance(signer.address);
  console.log("Balance:", ethers.formatEther(balance), "0G\n");

  const results = [];
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "0g-markets-"));

  for (const market of MARKETS) {
    const filePath = path.join(tmpDir, `market-${market.id}.json`);
    fs.writeFileSync(filePath, JSON.stringify(market, null, 2));

    console.log(`[${market.id}/19] Uploading: "${market.question}"`);
    try {
      const file = await ZgFile.fromFilePath(filePath);
      const [tree, treeErr] = await file.merkleTree();
      if (treeErr) { console.error("  Tree error:", treeErr); continue; }

      const rootHash = tree.rootHash();
      console.log("  Root hash:", rootHash);

      const [txHash, uploadErr] = await indexer.upload(file, RPC, signer);
      if (uploadErr) { console.error("  Upload error:", uploadErr); continue; }

      console.log("  TX hash:", txHash);
      results.push({ id: market.id, question: market.question, rootHash, txHash });
      await file.close();
    } catch (err) {
      console.error("  Error:", err.message || err);
    }
    // small delay to avoid nonce issues
    await new Promise(r => setTimeout(r, 2000));
  }

  console.log("\n=== RESULTS ===");
  console.log(JSON.stringify(results, null, 2));

  // Write results file
  fs.writeFileSync(
    path.join(process.cwd(), "storage-results.json"),
    JSON.stringify(results, null, 2)
  );
  console.log("\nSaved to storage-results.json");

  // Cleanup
  fs.rmSync(tmpDir, { recursive: true });
}

main().catch(console.error);
