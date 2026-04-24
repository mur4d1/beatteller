/**
 * NFT Issuer Account Setup Script
 * 
 * Bu script NFT issuer account'unu oluşturur ve Friendbot ile fund eder
 */

import * as StellarSdk from '@stellar/stellar-sdk';
import * as fs from 'fs';
import * as path from 'path';

async function setupIssuer() {
  console.log('🚀 Setting up NFT Issuer Account...\n');

  // Yeni keypair oluştur
  const issuerKeypair = StellarSdk.Keypair.random();
  
  console.log('✅ Generated new keypair:');
  console.log('Public Key:', issuerKeypair.publicKey());
  console.log('Secret Key:', issuerKeypair.secret());
  console.log('');

  // Friendbot ile fund et (Testnet)
  try {
    console.log('💰 Funding account with Friendbot...');
    const response = await fetch(
      `https://friendbot.stellar.org?addr=${encodeURIComponent(issuerKeypair.publicKey())}`
    );
    
    if (response.ok) {
      console.log('✅ Account funded successfully!');
      console.log('');
    } else {
      throw new Error('Friendbot request failed');
    }
  } catch (error) {
    console.error('❌ Failed to fund account:', error);
    process.exit(1);
  }

  // Account bilgilerini kontrol et
  try {
    const server = new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org');
    const account = await server.loadAccount(issuerKeypair.publicKey());
    
    console.log('📊 Account Details:');
    console.log('Account ID:', account.accountId());
    console.log('Sequence:', account.sequence);
    
    const xlmBalance = account.balances.find((b) => b.asset_type === 'native');
    if (xlmBalance && 'balance' in xlmBalance) {
      console.log('Balance:', xlmBalance.balance, 'XLM');
    }
    console.log('');
  } catch (error) {
    console.error('❌ Failed to load account:', error);
    process.exit(1);
  }

  // .env dosyasına kaydet
  const envPath = path.join(process.cwd(), '.env.local');
  const envContent = `# NFT Issuer Account (Testnet)
# ⚠️ Bu dosyayı asla commit etmeyin!
NFT_ISSUER_PUBLIC_KEY=${issuerKeypair.publicKey()}
NFT_ISSUER_SECRET_KEY=${issuerKeypair.secret()}
`;

  fs.writeFileSync(envPath, envContent);
  console.log('✅ Saved to .env.local');
  console.log('');

  // .gitignore'a ekle
  const gitignorePath = path.join(process.cwd(), '.gitignore');
  let gitignoreContent = '';
  
  if (fs.existsSync(gitignorePath)) {
    gitignoreContent = fs.readFileSync(gitignorePath, 'utf-8');
  }
  
  if (!gitignoreContent.includes('.env.local')) {
    fs.appendFileSync(gitignorePath, '\n# Environment variables\n.env.local\n');
    console.log('✅ Added .env.local to .gitignore');
  }

  console.log('');
  console.log('🎉 Setup complete!');
  console.log('');
  console.log('📝 Next steps:');
  console.log('1. Keep your .env.local file safe');
  console.log('2. Never commit your secret key');
  console.log('3. Use this issuer account to mint NFTs');
  console.log('');
  console.log('🔗 View account on Stellar Expert:');
  console.log(`https://stellar.expert/explorer/testnet/account/${issuerKeypair.publicKey()}`);
}

setupIssuer().catch(console.error);
