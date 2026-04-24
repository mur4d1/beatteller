# Beatellar NFT Smart Contract

## Overview

Beatellar, Stellar blockchain üzerinde çalışan basit bir NFT sistemi kullanır. Her beat, Stellar'ın native asset özelliği ile unique bir NFT olarak temsil edilir.

## Architecture

### Asset-Based NFT System

- **Asset Code Format**: `BEAT{beatId}` (örn: BEAT001, BEAT002, BEAT003)
- **Issuer Account**: NFT'leri mint eden merkezi hesap
- **Supply**: Her NFT için 1 adet (unique)
- **Metadata**: Transaction memo'sunda JSON formatında

## Features

### ✅ Implemented

1. **NFT Minting**
   - Yeni beat NFT'leri oluşturma
   - Otomatik trustline kurulumu
   - Metadata ekleme (title, producer, beatId)

2. **NFT Transfer**
   - Kullanıcılar arası NFT transferi
   - Otomatik trustline yönetimi

3. **NFT Ownership**
   - Kullanıcının sahip olduğu NFT'leri listeleme
   - Ownership kontrolü

### 🚧 Coming Soon

1. **Marketplace**
   - NFT listing
   - Buy/Sell orders
   - Price discovery

2. **Royalty System**
   - Otomatik royalty dağıtımı
   - Producer'a her satışta %10 komisyon

3. **Metadata Storage**
   - IPFS entegrasyonu
   - Off-chain metadata

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Create NFT Issuer Account

```bash
npx tsx scripts/setup-nft-issuer.ts
```

Bu script:
- Yeni bir Stellar keypair oluşturur
- Friendbot ile testnet XLM fund eder
- `.env.local` dosyasına kaydeder
- `.gitignore`'a ekler

### 3. Environment Variables

`.env.local` dosyası otomatik oluşturulur:

```env
NFT_ISSUER_PUBLIC_KEY=GXXX...
NFT_ISSUER_SECRET_KEY=SXXX...
```

⚠️ **Önemli**: Bu dosyayı asla commit etmeyin!

## Usage

### Mint NFT

```typescript
import { nftContract } from '@/contracts/nft-helper';

const result = await nftContract.mintNFT(
  {
    beatId: 1,
    title: 'Midnight Dreams',
    producer: 'DJ Stellar',
    bpm: 140,
    genre: 'Trap',
    price: '50',
    royaltyPercentage: 10,
  },
  recipientPublicKey
);

console.log('NFT Asset Code:', result.assetCode); // BEAT001
console.log('Transaction Hash:', result.txHash);
```

### Transfer NFT

```typescript
const result = await nftContract.transferNFT(
  1, // beatId
  fromPublicKey,
  toPublicKey,
  signerKeypair
);
```

### Get User NFTs

```typescript
const nfts = await nftContract.getUserNFTs(publicKey);

nfts.forEach((nft) => {
  console.log(`Beat #${nft.beatId}: ${nft.assetCode}`);
});
```

### Check Ownership

```typescript
const isOwner = await nftContract.checkNFTOwnership(1, publicKey);
console.log('Owns Beat #1:', isOwner);
```

## Contract Details

### Issuer Account

- **Network**: Testnet
- **Public Key**: Stored in `.env.local`
- **Initial Balance**: 10,000 XLM (from Friendbot)
- **Purpose**: Mint ve issue NFT assets

### Asset Properties

- **Type**: Credit Alphanum4 (4-12 karakter)
- **Code**: BEAT001, BEAT002, etc.
- **Amount**: 1 (her NFT unique)
- **Divisible**: No (integer amounts only)

### Transaction Flow

1. **Buy NFT**:
   ```
   User → Payment (XLM) → Marketplace
   Issuer → Mint NFT → User
   ```

2. **Transfer NFT**:
   ```
   User A → NFT Asset → User B
   ```

## Security

### Best Practices

1. ✅ Secret key `.env.local`'de saklanır
2. ✅ `.env.local` `.gitignore`'da
3. ✅ Production'da secret key server-side
4. ⚠️ Client-side minting sadece demo için

### Production Recommendations

1. **Backend API**: NFT minting backend'de yapılmalı
2. **Key Management**: AWS Secrets Manager, HashiCorp Vault
3. **Rate Limiting**: Spam önleme
4. **Validation**: Metadata ve ownership kontrolü

## Testing

### Testnet

- **Horizon**: https://horizon-testnet.stellar.org
- **Friendbot**: https://friendbot.stellar.org
- **Explorer**: https://stellar.expert/explorer/testnet

### Test Scenarios

1. Mint NFT
2. Transfer NFT
3. Check ownership
4. List user NFTs

## Deployment

### Testnet (Current)

```bash
npm run dev
```

### Mainnet (Future)

1. Create mainnet issuer account
2. Fund with real XLM
3. Update `.env.local` with mainnet keys
4. Change network to 'mainnet' in contract

## Resources

- [Stellar Documentation](https://developers.stellar.org/)
- [Stellar SDK](https://github.com/stellar/js-stellar-sdk)
- [Stellar Expert](https://stellar.expert/)
- [Stellar Laboratory](https://laboratory.stellar.org/)

## License

MIT
