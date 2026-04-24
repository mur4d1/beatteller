/**
 * Stellar NFT Helper - Asset-based NFT System
 * 
 * Bu basit NFT sistemi Stellar'ın native asset özelliğini kullanır.
 * Her beat unique bir asset olarak temsil edilir.
 */

import * as StellarSdk from '@stellar/stellar-sdk';

export interface NFTMetadata {
  beatId: number;
  title: string;
  producer: string;
  bpm: number;
  genre: string;
  price: string;
  royaltyPercentage: number;
}

export class StellarNFTContract {
  private server: StellarSdk.Horizon.Server;
  private networkPassphrase: string;
  private issuerKeypair: StellarSdk.Keypair;

  constructor(
    network: 'testnet' | 'mainnet' = 'testnet',
    issuerSecretKey?: string
  ) {
    this.server = new StellarSdk.Horizon.Server(
      network === 'testnet'
        ? 'https://horizon-testnet.stellar.org'
        : 'https://horizon.stellar.org'
    );
    this.networkPassphrase =
      network === 'testnet'
        ? StellarSdk.Networks.TESTNET
        : StellarSdk.Networks.PUBLIC;

    // Issuer account - NFT'leri mint eden hesap
    const secretKey = issuerSecretKey || process.env.NFT_ISSUER_SECRET_KEY;
    
    if (secretKey) {
      this.issuerKeypair = StellarSdk.Keypair.fromSecret(secretKey);
      console.log('✅ NFT Issuer loaded:', this.issuerKeypair.publicKey());
    } else {
      // Demo için random keypair (gerçek uygulamada kullanılmamalı)
      this.issuerKeypair = StellarSdk.Keypair.random();
      console.warn('⚠️ Using random issuer keypair for demo purposes');
      console.log('Issuer Public Key:', this.issuerKeypair.publicKey());
    }
  }

  /**
   * NFT Asset Code oluştur
   * Format: BEAT{beatId} (örn: BEAT001, BEAT002)
   */
  private generateAssetCode(beatId: number): string {
    return `BEAT${beatId.toString().padStart(3, '0')}`;
  }

  /**
   * Yeni bir NFT mint et (asset oluştur)
   */
  async mintNFT(
    metadata: NFTMetadata,
    recipientPublicKey: string
  ): Promise<{
    success: boolean;
    assetCode: string;
    txHash?: string;
    error?: string;
  }> {
    try {
      const assetCode = this.generateAssetCode(metadata.beatId);
      const asset = new StellarSdk.Asset(assetCode, this.issuerKeypair.publicKey());

      // Issuer account'u yükle
      const issuerAccount = await this.server.loadAccount(
        this.issuerKeypair.publicKey()
      );

      // Recipient account'u yükle
      const recipientAccount = await this.server.loadAccount(recipientPublicKey);

      // Transaction builder
      const transaction = new StellarSdk.TransactionBuilder(issuerAccount, {
        fee: StellarSdk.BASE_FEE,
        networkPassphrase: this.networkPassphrase,
      })
        // 1. Recipient'a trustline ekle (asset'i kabul etmesi için)
        .addOperation(
          StellarSdk.Operation.changeTrust({
            asset: asset,
            source: recipientPublicKey,
          })
        )
        // 2. NFT'yi recipient'a gönder (1 adet)
        .addOperation(
          StellarSdk.Operation.payment({
            destination: recipientPublicKey,
            asset: asset,
            amount: '1',
          })
        )
        // 3. NFT metadata'yı memo olarak ekle
        .addMemo(
          StellarSdk.Memo.text(
            JSON.stringify({
              type: 'NFT',
              beatId: metadata.beatId,
              title: metadata.title,
              producer: metadata.producer,
            }).substring(0, 28) // Stellar memo limit
          )
        )
        .setTimeout(180)
        .build();

      // İmzala
      transaction.sign(this.issuerKeypair);

      // Submit
      const result = await this.server.submitTransaction(transaction);

      return {
        success: true,
        assetCode,
        txHash: result.hash,
      };
    } catch (error: any) {
      console.error('NFT mint error:', error);
      return {
        success: false,
        assetCode: this.generateAssetCode(metadata.beatId),
        error: error.message,
      };
    }
  }

  /**
   * NFT transfer et (asset transfer)
   */
  async transferNFT(
    beatId: number,
    fromPublicKey: string,
    toPublicKey: string,
    signerKeypair: StellarSdk.Keypair
  ): Promise<{ success: boolean; txHash?: string; error?: string }> {
    try {
      const assetCode = this.generateAssetCode(beatId);
      const asset = new StellarSdk.Asset(assetCode, this.issuerKeypair.publicKey());

      const fromAccount = await this.server.loadAccount(fromPublicKey);

      const transaction = new StellarSdk.TransactionBuilder(fromAccount, {
        fee: StellarSdk.BASE_FEE,
        networkPassphrase: this.networkPassphrase,
      })
        // Receiver'a trustline ekle
        .addOperation(
          StellarSdk.Operation.changeTrust({
            asset: asset,
            source: toPublicKey,
          })
        )
        // NFT'yi transfer et
        .addOperation(
          StellarSdk.Operation.payment({
            destination: toPublicKey,
            asset: asset,
            amount: '1',
          })
        )
        .setTimeout(180)
        .build();

      transaction.sign(signerKeypair);

      const result = await this.server.submitTransaction(transaction);

      return {
        success: true,
        txHash: result.hash,
      };
    } catch (error: any) {
      console.error('NFT transfer error:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Kullanıcının sahip olduğu NFT'leri listele
   */
  async getUserNFTs(publicKey: string): Promise<
    Array<{
      assetCode: string;
      balance: string;
      issuer: string;
      beatId: number;
    }>
  > {
    try {
      const account = await this.server.loadAccount(publicKey);
      const nfts: Array<{
        assetCode: string;
        balance: string;
        issuer: string;
        beatId: number;
      }> = [];

      for (const balance of account.balances) {
        if (
          balance.asset_type !== 'native' &&
          'asset_code' in balance &&
          balance.asset_code.startsWith('BEAT')
        ) {
          const beatId = parseInt(balance.asset_code.replace('BEAT', ''));
          nfts.push({
            assetCode: balance.asset_code,
            balance: balance.balance,
            issuer: 'asset_issuer' in balance ? balance.asset_issuer : '',
            beatId,
          });
        }
      }

      return nfts;
    } catch (error) {
      console.error('Get user NFTs error:', error);
      return [];
    }
  }

  /**
   * NFT'nin sahibini kontrol et
   */
  async checkNFTOwnership(
    beatId: number,
    publicKey: string
  ): Promise<boolean> {
    const nfts = await this.getUserNFTs(publicKey);
    return nfts.some((nft) => nft.beatId === beatId && parseFloat(nft.balance) > 0);
  }

  /**
   * Issuer public key'i al
   */
  getIssuerPublicKey(): string {
    return this.issuerKeypair.publicKey();
  }

  /**
   * Issuer secret key'i al (sadece setup için)
   */
  getIssuerSecretKey(): string {
    return this.issuerKeypair.secret();
  }
}

// Singleton instance
export const nftContract = new StellarNFTContract('testnet');
