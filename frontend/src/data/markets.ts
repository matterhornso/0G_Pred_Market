export interface Market {
  id: number;
  question: string;
  category: string;
  creator: string;
  yesPrice: number;
  volume: string;
  endDate: string;
  imageEmoji: string;
  featured?: boolean;
  storageHash: string;
}

export const SAMPLE_MARKETS: Market[] = [
  { id: 0, question: "Will Bitcoin hit $150K by end of 2026?", category: "Crypto", creator: "0x7a3B...f91d", yesPrice: 62, volume: "$2.4M", endDate: "Dec 31, 2026", imageEmoji: "₿", featured: true, storageHash: "0x3a1f8b2c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a" },
  { id: 1, question: "Will Ethereum ETF surpass $50B AUM in 2026?", category: "Crypto", creator: "0x2eF1...8a3c", yesPrice: 45, volume: "$1.8M", endDate: "Dec 31, 2026", imageEmoji: "⟠", featured: true, storageHash: "0x4b2f9c3d5e6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c" },
  { id: 2, question: "Will AI replace 10% of coding jobs by 2027?", category: "Tech", creator: "0x9bC4...2d7e", yesPrice: 38, volume: "$890K", endDate: "Jan 1, 2027", imageEmoji: "🤖", storageHash: "0x5c3a0d4e6f7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d" },
  { id: 3, question: "Will Trump win 2028 presidential election?", category: "Politics", creator: "0x1dA8...5f2b", yesPrice: 31, volume: "$5.1M", endDate: "Nov 5, 2028", imageEmoji: "🇺🇸", featured: true, storageHash: "0x6d4b1e5f7a8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e" },
  { id: 4, question: "Will SpaceX land humans on Mars before 2030?", category: "Science", creator: "0x4fE2...9c1a", yesPrice: 18, volume: "$3.2M", endDate: "Dec 31, 2029", imageEmoji: "🚀", storageHash: "0x7e5c2f6a8b9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f" },
  { id: 5, question: "Will the Fed cut rates below 3% in 2026?", category: "Finance", creator: "0x8aB5...3e4d", yesPrice: 55, volume: "$1.1M", endDate: "Dec 31, 2026", imageEmoji: "📉", storageHash: "0x8f6d3a7b9c0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a" },
  { id: 6, question: "Will Apple release AR glasses in 2026?", category: "Tech", creator: "0x3cD9...7b2f", yesPrice: 42, volume: "$720K", endDate: "Dec 31, 2026", imageEmoji: "🕶️", storageHash: "0x9a7e4b8c0d1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b" },
  { id: 7, question: "Will Solana flip Ethereum in TVL?", category: "Crypto", creator: "0x6eA1...4d8c", yesPrice: 12, volume: "$440K", endDate: "Jun 30, 2026", imageEmoji: "◎", storageHash: "0xa08f5c9d1e2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c" },
  { id: 8, question: "Will there be a ceasefire in Ukraine by end of 2026?", category: "Politics", creator: "0x5bF3...1a9e", yesPrice: 67, volume: "$2.9M", endDate: "Dec 31, 2026", imageEmoji: "🕊️", storageHash: "0xb19a6d0e2f3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d" },
  { id: 9, question: "Will GTA 6 sell 50M copies in first month?", category: "Entertainment", creator: "0x2aE7...8c5f", yesPrice: 73, volume: "$1.5M", endDate: "Mar 31, 2026", imageEmoji: "🎮", storageHash: "0xc20b7e1f3a4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e" },
  { id: 10, question: "Will 0G Chain reach $1B TVL in 2026?", category: "Crypto", creator: "0x9dC2...6f3a", yesPrice: 28, volume: "$340K", endDate: "Dec 31, 2026", imageEmoji: "🌐", storageHash: "0xd31c8f2a4b5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f" },
  { id: 11, question: "Will global temperatures rise 1.5°C above pre-industrial by 2027?", category: "Science", creator: "0x7fB4...2e8d", yesPrice: 81, volume: "$610K", endDate: "Dec 31, 2027", imageEmoji: "🌡️", storageHash: "0xe42d9a3b5c6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a" },
  { id: 12, question: "Will Netflix stock hit $1000?", category: "Finance", creator: "0x1eA6...9d4b", yesPrice: 35, volume: "$280K", endDate: "Dec 31, 2026", imageEmoji: "📺", storageHash: "0xf53e0b4c6d7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b" },
  { id: 13, question: "Will a country adopt Bitcoin as legal tender in 2026?", category: "Crypto", creator: "0x4bD8...1c7e", yesPrice: 48, volume: "$920K", endDate: "Dec 31, 2026", imageEmoji: "🏦", storageHash: "0x064f1c5d7e8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c" },
  { id: 14, question: "Will OpenAI release GPT-5 before July 2026?", category: "Tech", creator: "0x8cF1...5a2d", yesPrice: 71, volume: "$1.3M", endDate: "Jul 1, 2026", imageEmoji: "🧠", storageHash: "0x175a2d6e8f9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d" },
  { id: 15, question: "Will the S&P 500 reach 7000 in 2026?", category: "Finance", creator: "0x5eA3...8d1f", yesPrice: 44, volume: "$2.1M", endDate: "Dec 31, 2026", imageEmoji: "📊", storageHash: "0x286b3e7f9a0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e" },
  { id: 16, question: "Will China invade Taiwan before 2028?", category: "Politics", creator: "0x3aB7...6c9e", yesPrice: 8, volume: "$4.7M", endDate: "Dec 31, 2027", imageEmoji: "⚔️", storageHash: "0x397c4f8a0b1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f" },
  { id: 17, question: "Will a memecoin reach $100B market cap?", category: "Crypto", creator: "0x6dC5...3a8f", yesPrice: 22, volume: "$560K", endDate: "Dec 31, 2026", imageEmoji: "🐕", storageHash: "0x4a8d5a9b1c2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a" },
  { id: 18, question: "Will nuclear fusion achieve net energy gain commercially?", category: "Science", creator: "0x2fE9...7b4a", yesPrice: 15, volume: "$380K", endDate: "Dec 31, 2028", imageEmoji: "⚛️", storageHash: "0x5b9e6b0c2d3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b" },
  { id: 19, question: "Will Lionel Messi win another Ballon d'Or?", category: "Sports", creator: "0x8aD2...4e1c", yesPrice: 9, volume: "$210K", endDate: "Dec 15, 2026", imageEmoji: "⚽", storageHash: "0x6c0f7c1d3e4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c" },
];

export const CATEGORIES = ["All", "Crypto", "Politics", "Tech", "Finance", "Science", "Entertainment", "Sports"];
