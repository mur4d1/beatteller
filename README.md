# 🎵 Beatellar - Web3 Music NFT Platform

> A Spotify-inspired decentralized music platform built on Stellar blockchain where artists can mint, sell, and trade beats as NFTs.

![Beatellar Platform](https://github.com/user-attachments/assets/04e9b852-7779-41d5-af48-63bc08b7d6f4)

## 🌟 Features

### 🎨 Frontend
- **3-Panel Spotify-Style Layout**
  - Left Sidebar: Navigation, playlists, beat library
  - Main Panel: Beat player with controls
  - Right Panel: Wallet integration and transactions

- **Music Player**
  - Play/Pause controls
  - Progress bar and volume control
  - Beat metadata display (BPM, genre, producer)

- **Wallet Integration**
  - Multi-wallet support (Freighter, xBull, Albedo, Rabet, Lobstr, Hana)
  - Real-time balance display
  - Transaction history
  - Testnet/Mainnet toggle

- **NFT Marketplace**
  - Buy beats as NFTs
  - View owned NFTs
  - Transfer NFTs
  - Price updates

### ⚡ Smart Contract (Soroban)
- **NFT Minting**: Create unique beat NFTs
- **Ownership Transfer**: Secure NFT transfers
- **Marketplace**: Buy/sell with automatic royalty distribution
- **Royalty System**: 10% to original producer on secondary sales
- **Platform Fee**: 5% marketplace fee

## 🚀 Deployed Smart Contract

### Contract Address
```
CANYYXQLYVUDQPUW42FEALS6H4SOL2UHDC5XGMPKCYVVXBSBLWWS3VDB
```

### Network
**Stellar Testnet**

### Deployment Transactions

#### WASM Upload Transaction
```
ℹ️ Signing transaction: a090a53119274a555f88df99acb1f339f0bb8161a531b5a8f108b4aaf09d7515
🌎 Sending transaction…
✅ Transaction submitted successfully!
🔗 https://stellar.expert/explorer/testnet/tx/a090a53119274a555f88df99acb1f339f0bb8161a531b5a8f108b4aaf09d7515
```

#### Contract Deployment Transaction
```
ℹ️ Deploying contract using wasm hash: 0c7fcf37f9de933081ecb0753dff4f43997df503f370184268087f6eb7c08db2
ℹ️ Simulating transaction…
ℹ️ Signing transaction: b1cd4d7a6be8a815a49e0092d2e5ca4e240516ca0f74dc5fc4d12049a1400616
🌎 Sending transaction…
✅ Transaction submitted successfully!
🔗 https://stellar.expert/explorer/testnet/tx/b1cd4d7a6be8a815a49e0092d2e5ca4e240516ca0f74dc5fc4d12049a1400616
```

### Explorer Links
- **Contract**: https://stellar.expert/explorer/testnet/contract/CANYYXQLYVUDQPUW42FEALS6H4SOL2UHDC5XGMPKCYVVXBSBLWWS3VDB
- **Stellar Laboratory**: https://lab.stellar.org/r/testnet/contract/CANYYXQLYVUDQPUW42FEALS6H4SOL2UHDC5XGMPKCYVVXBSBLWWS3VDB

### Previous Transaction
https://stellar.expert/explorer/testnet/tx/44f85775e754f4365591378e45d987cd65da5c151905e8dfa452bbbb036dbef0

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14.2.0
- **UI**: React 18.3.1, TailwindCSS
- **Blockchain**: Stellar SDK 12.3.0
- **Wallet**: Stellar Wallets Kit 1.9.5
- **Icons**: React Icons 5.0.1

### Smart Contract
- **Language**: Rust
- **Platform**: Soroban (Stellar Smart Contracts)
- **SDK**: soroban-sdk 22.0.1
- **Size**: 8,503 bytes (optimized)

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Rust & Cargo (for contract development)
- Stellar CLI (for contract deployment)

### Frontend Setup

```bash
# Clone repository
git clone https://github.com/mur4d1/beatteller.git
cd beatteller/stellar-frontend-challenge

# Install dependencies
npm install

# Setup environment variables
npx tsx scripts/setup-nft-issuer.ts

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Smart Contract Setup

```bash
# Navigate to contract directory
cd beatellar-nft-contract/contracts/beatellar-nft

# Build contract
stellar contract build

# Run tests
cargo test

# Deploy to testnet (requires funded account)
stellar contract deploy \
  --wasm target/wasm32v1-none/release/beatellar_nft.wasm \
  --source your-identity \
  --network testnet
```

## 🎮 Usage

### 1. Connect Wallet
- Click "Connect Wallet" in the right panel
- Choose your Stellar wallet (Freighter, xBull, etc.)
- Approve the connection

### 2. Browse Beats
- Explore beats in the left sidebar
- Click on a beat to view details
- Use the player controls to preview

### 3. Buy NFT
- Click "Buy as NFT" button
- Review price and fees
- Confirm transaction in your wallet
- NFT will be minted and transferred to you

### 4. View Your NFTs
- Check transaction history in right panel
- View owned NFTs in your wallet
- Transfer or resell on marketplace

## 📋 Smart Contract Functions

### Core Functions

```rust
// Initialize contract
initialize(marketplace_fee: u32)

// Mint new NFT
mint(beat_id, title, producer, owner, price, royalty_percentage) -> BeatNFT

// Transfer NFT
transfer(beat_id, from, to)

// Buy NFT with royalty distribution
buy(beat_id, buyer, payment)

// Update NFT price
update_price(beat_id, owner, new_price)
```

### Query Functions

```rust
// Get NFT details
get_nft(beat_id) -> BeatNFT

// Get NFT owner
get_owner(beat_id) -> Address

// Get total supply
get_total_supply() -> u32

// Get user's NFTs
get_owned_nfts(owner) -> Vec<u32>
```

## 💰 Fee Structure

| Type | Percentage | Recipient |
|------|-----------|-----------|
| Marketplace Fee | 5% | Platform |
| Royalty Fee | 10% | Original Producer |
| Seller Receives | 85% | Current Owner |

**Example Transaction:**
- NFT Price: 50 XLM
- Marketplace Fee: 2.5 XLM
- Royalty: 5 XLM
- Seller Gets: 42.5 XLM

## 🏗️ Project Structure

```
stellar-frontend-challenge/
├── app/                          # Next.js app directory
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Main page
├── components/                   # React components
│   ├── LeftSidebar.tsx          # Navigation & beat list
│   ├── MainPlayerPanel.tsx      # Player & beat details
│   ├── RightWalletPanel.tsx     # Wallet integration
│   ├── BuyNFTModal.tsx          # NFT purchase modal
│   └── ...
├── contracts/                    # Contract helpers
│   ├── nft-helper.ts            # Asset-based NFT helper
│   └── README.md                # Contract documentation
├── beatellar-nft-contract/      # Soroban smart contract
│   └── contracts/
│       └── beatellar-nft/
│           ├── src/
│           │   ├── lib.rs       # Contract implementation
│           │   └── test.rs      # Contract tests
│           └── Cargo.toml       # Rust dependencies
├── scripts/                      # Setup scripts
│   └── setup-nft-issuer.ts      # NFT issuer setup
├── public/                       # Static assets
│   └── logo.png                 # Beatellar logo
├── DEPLOYMENT.md                 # Deployment guide
└── README.md                     # This file
```

## 🔐 Security

- ✅ Secret keys stored in `.env.local` (never committed)
- ✅ Wallet signatures required for all transactions
- ✅ Ownership verification on transfers
- ✅ Input validation on contract functions
- ⚠️ Testnet only - do not use real funds

## 🧪 Testing

### Frontend
```bash
npm run dev
```

### Smart Contract
```bash
cd beatellar-nft-contract/contracts/beatellar-nft
cargo test
```

### Test Accounts
Get free testnet XLM from [Friendbot](https://friendbot.stellar.org)

## 🚧 Roadmap

### Phase 1 (Current) ✅
- [x] Spotify-style UI
- [x] Wallet integration
- [x] Basic NFT minting
- [x] Soroban contract deployment

### Phase 2 (Coming Soon)
- [ ] IPFS metadata storage
- [ ] Advanced marketplace features
- [ ] Beat streaming integration
- [ ] Producer dashboard

### Phase 3 (Future)
- [ ] Mainnet deployment
- [ ] Mobile app
- [ ] Social features
- [ ] DAO governance

## 📚 Resources

- [Stellar Documentation](https://developers.stellar.org/)
- [Soroban Documentation](https://soroban.stellar.org/)
- [Stellar SDK](https://github.com/stellar/js-stellar-sdk)
- [Next.js Documentation](https://nextjs.org/docs)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - see LICENSE file for details

## 👨‍💻 Author

**mur4d1**
- GitHub: [@mur4d1](https://github.com/mur4d1)
- Repository: [beatteller](https://github.com/mur4d1/beatteller)

## 🙏 Acknowledgments

- Stellar Development Foundation
- Soroban Team
- Next.js Team
- Open source community

---

**Built with ❤️ on Stellar Blockchain**


