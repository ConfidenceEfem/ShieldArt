# ShadeMarket — Private NFT Marketplace

A privacy-first NFT marketplace on Sepolia testnet powered by Zama FHE.

## Stack
- Vite 5 + React 18
- styled-components
- react-router-dom
- ethers.js v5 (MetaMask / Sepolia)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Pages
- `/` — Home (hero, trending, drops, FHE explainer)
- `/explore` — Browse NFTs & collections with filters
- `/collection/:id` — Collection detail + NFT grid
- `/collection/:id/nft/:nftId` — NFT detail, buy, make offer
- `/launch` — 4-step wizard to deploy a collection
- `/list` — List your NFT for sale (fixed/auction/offers)
- `/drops` — Live & upcoming encrypted drops
- `/activity` — Global trade activity feed
- `/profile` — Your NFTs, listings, offers, history
- `/settings` — Profile, notifications, FHE privacy, wallet

## Notes
- Wallet connect triggers MetaMask and auto-switches to Sepolia
- All smart contract calls are UI stubs (ready for FHE contract integration)
- No cross-chain; Sepolia only
