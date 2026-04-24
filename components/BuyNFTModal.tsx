'use client';

import { useState } from 'react';
import { FiX, FiCheck, FiAlertCircle } from 'react-icons/fi';
import { stellar } from '@/lib/stellar-helper';
import { nftContract } from '@/contracts/nft-helper';

interface BuyNFTModalProps {
  isOpen: boolean;
  onClose: () => void;
  beat: {
    id: number;
    title: string;
    producer: string;
    bpm: number;
    genre: string;
  };
  publicKey: string | null;
  onSuccess: () => void;
}

export default function BuyNFTModal({ isOpen, onClose, beat, publicKey, onSuccess }: BuyNFTModalProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [nftAssetCode, setNftAssetCode] = useState<string | null>(null);

  // Mock NFT price - gerçek uygulamada backend'den gelir
  const nftPrice = '50';
  const platformFee = '2.5';
  const totalPrice = (parseFloat(nftPrice) + parseFloat(platformFee)).toFixed(1);

  // NFT satış için destination address (örnek - gerçek uygulamada marketplace contract olur)
  const MARKETPLACE_ADDRESS = 'GCDNJUBQSX7AJWLJACMJ7I4BC3Z47BQUTMHEICZLE6MU4KQBRYG5JY6B';

  const handleBuyNFT = async () => {
    if (!publicKey) {
      setError('Please connect your wallet first');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // 1. Önce payment yap (NFT satın alma ücreti)
      console.log('💰 Processing payment...');
      const paymentResult = await stellar.sendPayment({
        from: publicKey,
        to: MARKETPLACE_ADDRESS,
        amount: totalPrice,
        memo: `NFT:Beat#${beat.id}`,
      });

      if (!paymentResult.success) {
        throw new Error('Payment failed');
      }

      console.log('✅ Payment successful:', paymentResult.hash);

      // 2. NFT mint et (Asset oluştur ve gönder)
      console.log('🎨 Minting NFT...');
      const mintResult = await nftContract.mintNFT(
        {
          beatId: beat.id,
          title: beat.title,
          producer: beat.producer,
          bpm: beat.bpm,
          genre: beat.genre,
          price: nftPrice,
          royaltyPercentage: 10,
        },
        publicKey
      );

      if (!mintResult.success) {
        throw new Error(mintResult.error || 'NFT minting failed');
      }

      console.log('✅ NFT minted:', mintResult.assetCode);

      setTxHash(mintResult.txHash || paymentResult.hash);
      setNftAssetCode(mintResult.assetCode);
      setSuccess(true);
      onSuccess();

      // 3 saniye sonra modal'ı kapat
      setTimeout(() => {
        onClose();
        setSuccess(false);
        setTxHash(null);
        setNftAssetCode(null);
      }, 5000);
    } catch (err: any) {
      console.error('NFT purchase error:', err);
      setError(err.message || 'Transaction failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#121218] rounded-2xl border border-white/10 max-w-md w-full overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <h2 className="text-xl font-bold text-white">Buy Beat as NFT</h2>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white transition-colors"
            disabled={loading}
          >
            <FiX className="text-2xl" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {!success ? (
            <>
              {/* Beat Info */}
              <div className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 rounded-xl p-4 border border-blue-500/20 mb-6">
                <div className="flex gap-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-3xl">
                    🎵
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-1">{beat.title}</h3>
                    <p className="text-sm text-white/60 mb-2">by {beat.producer}</p>
                    <div className="flex gap-2">
                      <span className="px-2 py-0.5 bg-white/10 rounded text-xs">
                        {beat.bpm} BPM
                      </span>
                      <span className="px-2 py-0.5 bg-white/10 rounded text-xs">
                        {beat.genre}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="bg-white/5 rounded-xl p-4 mb-6 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">NFT Price</span>
                  <span className="text-white font-medium">{nftPrice} XLM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Platform Fee (5%)</span>
                  <span className="text-white font-medium">{platformFee} XLM</span>
                </div>
                <div className="border-t border-white/10 pt-3 flex justify-between">
                  <span className="text-white font-semibold">Total</span>
                  <span className="text-white font-bold text-lg">{totalPrice} XLM</span>
                </div>
              </div>

              {/* NFT Benefits */}
              <div className="bg-white/5 rounded-xl p-4 mb-6">
                <p className="text-xs font-semibold text-white/60 mb-3">What you get:</p>
                <div className="space-y-2 text-sm text-white/80">
                  <div className="flex items-center gap-2">
                    <FiCheck className="text-[#1DB954]" />
                    <span>Full commercial rights</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiCheck className="text-[#1DB954]" />
                    <span>High-quality WAV file</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiCheck className="text-[#1DB954]" />
                    <span>Resell rights on marketplace</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiCheck className="text-[#1DB954]" />
                    <span>10% royalty to original artist</span>
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 mb-4 flex items-start gap-2">
                  <FiAlertCircle className="text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-400">{error}</p>
                </div>
              )}

              {/* Wallet Check */}
              {!publicKey && (
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 mb-4 flex items-start gap-2">
                  <FiAlertCircle className="text-yellow-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-yellow-400">Please connect your wallet to continue</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  disabled={loading}
                  className="flex-1 py-3 bg-white/5 border border-white/10 rounded-lg font-medium hover:bg-white/10 transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleBuyNFT}
                  disabled={loading || !publicKey}
                  className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed web3-glow flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-solid border-white border-r-transparent"></div>
                      Processing...
                    </>
                  ) : (
                    <>Buy Now</>
                  )}
                </button>
              </div>
            </>
          ) : (
            /* Success State */
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiCheck className="text-5xl text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Purchase Successful!</h3>
              <p className="text-white/60 mb-2">
                You now own <span className="text-white font-medium">{beat.title}</span> NFT
              </p>
              
              {nftAssetCode && (
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3 mb-4">
                  <p className="text-xs text-white/60 mb-1">NFT Asset Code</p>
                  <p className="text-sm font-mono text-blue-400">{nftAssetCode}</p>
                </div>
              )}
              
              {txHash && (
                <a
                  href={stellar.getExplorerLink(txHash, 'tx')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                >
                  View transaction on Stellar Expert →
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
