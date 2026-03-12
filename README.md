# 0G Prediction Market

A decentralized prediction market built on [0G Chain](https://0g.ai) with a unique twist: if your market doesn't hit **$10,000 in trading volume within 24 hours**, you're banned from creating markets for 24 hours. High stakes for market creators, high quality for traders.

Built with Next.js, Foundry, 0G Storage, and 0G DA.

![0G Prediction Market](https://img.shields.io/badge/chain-0G%20Galileo-blue) ![Solidity](https://img.shields.io/badge/solidity-%5E0.8.19-purple) ![Next.js](https://img.shields.io/badge/next.js-15-black)

---

## How It Works

1. **Anyone can create a market** — ask any yes/no question with a resolution date
2. **The clock starts ticking** — your market has 24 hours to reach $10K in trading volume
3. **Miss the threshold?** — you're banned from creating new markets for 24 hours
4. **Hit the threshold?** — your market stays live and you can create more anytime
5. **Trade freely** — buy Yes or No shares using a constant-product AMM
6. **Market resolves** — the creator resolves the outcome, winners claim their payouts

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Smart Contract | Solidity ^0.8.19 (Foundry) |
| Frontend | Next.js 15, React 19, TailwindCSS |
| Chain | 0G Galileo Testnet (Chain ID: 16601) |
| Data Storage | 0G Storage |
| Data Availability | 0G DA Client |

## Deployed Contract

| | |
|---|---|
| **Contract** | `PredictionMarket.sol` |
| **Address** | [`0x8d8BF80a920763f02C23e666F0DA4C8AA0452b22`](https://chainscan-galileo.0g.ai/address/0x8d8BF80a920763f02C23e666F0DA4C8AA0452b22) |
| **Deploy Tx** | [`0x8064b179b60ef34d70b181b814476a9c7652e1534e73494b2282be7ae0913577`](https://chainscan-galileo.0g.ai/tx/0x8064b179b60ef34d70b181b814476a9c7652e1534e73494b2282be7ae0913577) |
| **Deployer** | [`0x81A280D4a8C2bdF74A0e902b55f42557784Cf68a`](https://chainscan-galileo.0g.ai/address/0x81A280D4a8C2bdF74A0e902b55f42557784Cf68a) |
| **Network** | 0G Galileo Testnet |

## Sample Markets on 0G Storage

All 20 sample markets are stored on 0G Storage. Each market's full metadata (question, category, options, resolution criteria) is persisted on-chain via 0G's decentralized storage layer.

| # | Market | Tx Hash | Explorer |
|---|--------|---------|----------|
| 0 | Will Bitcoin hit $150K by end of 2026? | `0xc78dd3a1deb40757efe9fb8a6dcc5bae7c8d26291ddfdcd514802f4515aa5d34` | [View](https://chainscan-galileo.0g.ai/tx/0xc78dd3a1deb40757efe9fb8a6dcc5bae7c8d26291ddfdcd514802f4515aa5d34) |
| 1 | Will Ethereum ETF surpass $50B AUM in 2026? | `0x051c339b66689629c34e223878dab37e3ae66905a8489c4e8b6ba7230f974f9f` | [View](https://chainscan-galileo.0g.ai/tx/0x051c339b66689629c34e223878dab37e3ae66905a8489c4e8b6ba7230f974f9f) |
| 2 | Will AI replace 10% of coding jobs by 2027? | `0xc6294b8d482b3a5267d2e95de0e9ec0941a929f3d5b7279ad4ecf31674e37ccc` | [View](https://chainscan-galileo.0g.ai/tx/0xc6294b8d482b3a5267d2e95de0e9ec0941a929f3d5b7279ad4ecf31674e37ccc) |
| 3 | Will Trump win 2028 presidential election? | `0x869e87e0e2115bf22120d179a9650b52cab8f171fde6d14f1935f147dd8fc9bd` | [View](https://chainscan-galileo.0g.ai/tx/0x869e87e0e2115bf22120d179a9650b52cab8f171fde6d14f1935f147dd8fc9bd) |
| 4 | Will SpaceX land humans on Mars before 2030? | `0x8e259eb7058b1d38d1314c5d162d7062c4fd5ef755f0d007550b7c012e8fe04a` | [View](https://chainscan-galileo.0g.ai/tx/0x8e259eb7058b1d38d1314c5d162d7062c4fd5ef755f0d007550b7c012e8fe04a) |
| 5 | Will the Fed cut rates below 3% in 2026? | `0x148a42054081d4fd837a9f8ede0778696516603447d0288e9579fd2c72f214f0` | [View](https://chainscan-galileo.0g.ai/tx/0x148a42054081d4fd837a9f8ede0778696516603447d0288e9579fd2c72f214f0) |
| 6 | Will Apple release AR glasses in 2026? | `0xe676a5bd42c4928e72752c1ac6b4bfed6f906dd559d1ea4b29fe9e0fe77d1186` | [View](https://chainscan-galileo.0g.ai/tx/0xe676a5bd42c4928e72752c1ac6b4bfed6f906dd559d1ea4b29fe9e0fe77d1186) |
| 7 | Will Solana flip Ethereum in TVL? | `0x81643f9e735a309b29408dc5d0b60e5329000349f3d5047f67be5c6dbf96f283` | [View](https://chainscan-galileo.0g.ai/tx/0x81643f9e735a309b29408dc5d0b60e5329000349f3d5047f67be5c6dbf96f283) |
| 8 | Will there be a ceasefire in Ukraine by end of 2026? | `0x78246b5c9a448f307715b419dc3a630ddb9a23fbbfa273a62833b5677a84aeba` | [View](https://chainscan-galileo.0g.ai/tx/0x78246b5c9a448f307715b419dc3a630ddb9a23fbbfa273a62833b5677a84aeba) |
| 9 | Will GTA 6 sell 50M copies in first month? | `0x23da5f8c3311e4f94a9f466b98917b3986512e7ab49d947145d9df231da3af2b` | [View](https://chainscan-galileo.0g.ai/tx/0x23da5f8c3311e4f94a9f466b98917b3986512e7ab49d947145d9df231da3af2b) |
| 10 | Will 0G Chain reach $1B TVL in 2026? | `0x83370490af948bdac5758150a84ced210c0ca8edb0f4cd1847f112bf6a427cba` | [View](https://chainscan-galileo.0g.ai/tx/0x83370490af948bdac5758150a84ced210c0ca8edb0f4cd1847f112bf6a427cba) |
| 11 | Will global temperatures rise 1.5C above pre-industrial by 2027? | `0x811195b3767539e412b7b93a51150fc64eca47aea3564e232556fb48ed45a64a` | [View](https://chainscan-galileo.0g.ai/tx/0x811195b3767539e412b7b93a51150fc64eca47aea3564e232556fb48ed45a64a) |
| 12 | Will Netflix stock hit $1000? | `0x0723ab02b99ce169ce5ea2e7e8897f7e81f535ad9d87a612cf617a7bf69274c4` | [View](https://chainscan-galileo.0g.ai/tx/0x0723ab02b99ce169ce5ea2e7e8897f7e81f535ad9d87a612cf617a7bf69274c4) |
| 13 | Will a country adopt Bitcoin as legal tender in 2026? | `0xbdea37bb14aa2fe87d0afe2e5eb33d0224293fa26c745612d68b86fad5490e45` | [View](https://chainscan-galileo.0g.ai/tx/0xbdea37bb14aa2fe87d0afe2e5eb33d0224293fa26c745612d68b86fad5490e45) |
| 14 | Will OpenAI release GPT-5 before July 2026? | `0x8b6a6bffa962cea5343fb3170e43b40073e1d758f26aab97a9a972ef351990c4` | [View](https://chainscan-galileo.0g.ai/tx/0x8b6a6bffa962cea5343fb3170e43b40073e1d758f26aab97a9a972ef351990c4) |
| 15 | Will the S&P 500 reach 7000 in 2026? | `0xf2be51f8654a1969f6db4d31ab7aef4e11821225ded584b8ecad90e35b0f8677` | [View](https://chainscan-galileo.0g.ai/tx/0xf2be51f8654a1969f6db4d31ab7aef4e11821225ded584b8ecad90e35b0f8677) |
| 16 | Will China invade Taiwan before 2028? | `0xdd3acff5610e82574bf69b20741d65be64e823c9c23f8075c25695a6a294f95d` | [View](https://chainscan-galileo.0g.ai/tx/0xdd3acff5610e82574bf69b20741d65be64e823c9c23f8075c25695a6a294f95d) |
| 17 | Will a memecoin reach $100B market cap? | `0xff4fcaca3f4d5d854dee1602d9520e5603e509618e2c419d280e6b7233bc8cef` | [View](https://chainscan-galileo.0g.ai/tx/0xff4fcaca3f4d5d854dee1602d9520e5603e509618e2c419d280e6b7233bc8cef) |
| 18 | Will nuclear fusion achieve net energy gain commercially? | `0x21dac01345b7156a50ac8ca561574f8889f6b0f15c8fd0f5d7363d317ffd0680` | [View](https://chainscan-galileo.0g.ai/tx/0x21dac01345b7156a50ac8ca561574f8889f6b0f15c8fd0f5d7363d317ffd0680) |
| 19 | Will Lionel Messi win another Ballon d'Or? | `0xc29a02569bfd4e1f6602a2a653141b7bcc75e3892ea6dfc38eefa47214f8be45` | [View](https://chainscan-galileo.0g.ai/tx/0xc29a02569bfd4e1f6602a2a653141b7bcc75e3892ea6dfc38eefa47214f8be45) |

## Project Structure

```
0G_Pred_Market/
├── contracts/               # Foundry project
│   └── src/
│       └── PredictionMarket.sol
├── frontend/                # Next.js 15 app
│   └── src/app/
│       ├── page.tsx         # Home — browse markets
│       ├── market/[id]/     # Market detail — trade
│       ├── create/          # Create a market
│       ├── portfolio/       # Your positions
│       └── api-docs/        # 0G DA API documentation
├── scripts/
│   ├── upload-markets.mjs   # 0G Storage upload script
│   └── storage-results.json # Upload results with tx hashes
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- [Foundry](https://book.getfoundry.sh/getting-started/installation)
- 0G Galileo testnet tokens ([Faucet](https://faucet.0g.ai))

### Run Locally

```bash
# Install frontend dependencies
cd frontend && npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Compile Contracts

```bash
cd contracts
forge build
```

## Smart Contract

The `PredictionMarket` contract implements:

- **Constant-product AMM** for Yes/No share pricing
- **Volume threshold enforcement** — markets must hit 10,000 tokens in 24h
- **Creator ban system** — 24h cooldown on market creation if threshold is missed
- **Position tracking** — per-user Yes/No share balances
- **Market resolution** — creator resolves, winners claim proportional payouts

Key constants:
```solidity
uint256 public constant VOLUME_THRESHOLD = 10_000 ether;
uint256 public constant BAN_DURATION = 24 hours;
uint256 public constant VOLUME_WINDOW = 24 hours;
```

## 0G Integration

### 0G Storage
All market metadata is stored on 0G's decentralized storage network. Each market upload returns a `rootHash` used to retrieve data, and a `txHash` proving the upload on-chain.

### 0G DA (Data Availability)
The API layer uses 0G DA Client for serving market data to third-party consumers. Endpoints are documented at `/api-docs` in the app.

## Network Config

```
Network:   0G Galileo Testnet
Chain ID:  16601
RPC:       https://evmrpc-testnet.0g.ai
Explorer:  https://chainscan-galileo.0g.ai
Token:     OG
```

## License

MIT
