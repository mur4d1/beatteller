# Beatellar - Deployment Information

## 🚀 Deployed Smart Contract

### Soroban NFT Contract

**Contract Address:**
```
CANYYXQLYVUDQPUW42FEALS6H4SOL2UHDC5XGMPKCYVVXBSBLWWS3VDB
```

**Network:** Stellar Testnet

**Deployer Account:**
```
GDJODCVJXPJCE42AC5VQTLM2O376I4M5YRAUHABW6LHIOSE3ZPKZTU2W
```

**WASM Hash:**
```
0c7fcf37f9de933081ecb0753dff4f43997df503f370184268087f6eb7c08db2
```

**Contract Size:** 8,503 bytes

---

## 🔗 Explorer Links

### Contract
- **Stellar Expert:** https://stellar.expert/explorer/testnet/contract/CANYYXQLYVUDQPUW42FEALS6H4SOL2UHDC5XGMPKCYVVXBSBLWWS3VDB
- **Stellar Laboratory:** https://lab.stellar.org/r/testnet/contract/CANYYXQLYVUDQPUW42FEALS6H4SOL2UHDC5XGMPKCYVVXBSBLWWS3VDB

### Deployment Transactions
- **Upload WASM:** https://stellar.expert/explorer/testnet/tx/a090a53119274a555f88df99acb1f339f0bb8161a531b5a8f108b4aaf09d7515
- **Deploy Contract:** https://stellar.expert/explorer/testnet/tx/b1cd4d7a6be8a815a49e0092d2e5ca4e240516ca0f74dc5fc4d12049a1400616

---

## 📋 Contract Functions

### Core Functions

1. **initialize(marketplace_fee: u32)**
   - Initialize contract with marketplace fee percentage
   - Must be called once after deployment

2. **mint(beat_id, title, producer, owner, price, royalty_percentage)**
   - Mint a new Beat NFT
   - Returns: BeatNFT struct

3. **transfer(beat_id, from, to)**
   - Transfer NFT ownership
   - Requires: from signature

4. **buy(beat_id, buyer, payment)**
   - Purchase NFT with automatic royalty distribution
   - Requires: buyer signature

### Query Functions

5. **get_nft(beat_id) -> BeatNFT**
   - Get NFT details

6. **get_owner(beat_id) -> Address**
   - Get current NFT owner

7. **get_total_supply() -> u32**
   - Get total number of minted NFTs

8. **get_owned_nfts(owner) -> Vec<u32>**
   - Get all NFT IDs owned by an address

9. **update_price(beat_id, owner, new_price)**
   - Update NFT listing price
   - Requires: owner signature

---

## 🏗️ Architecture

### NFT Structure
```rust
pub struct BeatNFT {
    pub beat_id: u32,
    pub title: String,
    pub producer: String,
    pub owner: Address,
    pub price: i128,
    pub royalty_percentage: u32,
}
```

### Storage Keys
- `NFT(beat_id)` - NFT metadata
- `Owner(beat_id)` - Current owner address
- `TotalSupply` - Total minted NFTs
- `MarketplaceFee` - Platform fee percentage

---

## 💰 Fee Structure

### Marketplace Fee
- Default: 5%
- Configurable during initialization

### Royalty Fee
- Per NFT: 10% (configurable)
- Paid to original producer on secondary sales

### Example Transaction
```
NFT Price: 50 XLM
Marketplace Fee (5%): 2.5 XLM
Royalty (10%): 5 XLM
Seller Receives: 42.5 XLM
```

---

## 🔐 NFT Issuer Account (Asset-Based System)

**Public Key:**
```
GAZFB7SWTQXRCYXNKVWUHWR5SESZCJPOUZVYOR3JRIA2ZSNNSCKO5XXY
```

**Purpose:** Mint Stellar assets for NFT representation

**Explorer:** https://stellar.expert/explorer/testnet/account/GAZFB7SWTQXRCYXNKVWUHWR5SESZCJPOUZVYOR3JRIA2ZSNNSCKO5XXY

---

## 🛠️ Development

### Build Contract
```bash
cd beatellar-nft-contract/contracts/beatellar-nft
stellar contract build
```

### Run Tests
```bash
cargo test
```

### Deploy to Testnet
```bash
stellar contract deploy \
  --wasm target/wasm32v1-none/release/beatellar_nft.wasm \
  --source beatellar-deployer \
  --network testnet
```

### Initialize Contract
```bash
stellar contract invoke \
  --id CANYYXQLYVUDQPUW42FEALS6H4SOL2UHDC5XGMPKCYVVXBSBLWWS3VDB \
  --source beatellar-deployer \
  --network testnet \
  -- initialize --marketplace_fee 5
```

---

## 📦 Dependencies

### Rust
- soroban-sdk: 22.0.1
- Rust edition: 2021

### Frontend
- @stellar/stellar-sdk: ^12.3.0
- Next.js: 14.2.0
- React: 18.3.1

---

## 🌐 Networks

### Testnet (Current)
- Horizon: https://horizon-testnet.stellar.org
- Friendbot: https://friendbot.stellar.org
- Network Passphrase: "Test SDF Network ; September 2015"

### Mainnet (Future)
- Horizon: https://horizon.stellar.org
- Network Passphrase: "Public Global Stellar Network ; September 2015"

---

## 📝 Notes

- Contract is deployed on **Testnet** for testing purposes
- Use Friendbot to get free testnet XLM
- Never use testnet keys on mainnet
- Keep secret keys secure and never commit them

---

## 🔄 Version History

### v0.1.0 (Current)
- Initial Soroban contract deployment
- Basic NFT minting and transfer
- Royalty system implementation
- Marketplace fee structure

---

## 📞 Support

- GitHub: https://github.com/mur4d1/beatteller
- Stellar Docs: https://developers.stellar.org/
- Soroban Docs: https://soroban.stellar.org/

---

**Last Updated:** April 17, 2026
**Deployed By:** mur4d1
