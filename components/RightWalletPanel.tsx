'use client';

import { useState, useEffect } from 'react';
import { FiWifi, FiWifiOff, FiCopy, FiExternalLink, FiCheck } from 'react-icons/fi';
import { stellar } from '@/lib/stellar-helper';

interface Transaction {
  id: string;
  type: string;
  amount?: string;
  asset?: string;
  from?: string;
  to?: string;
  createdAt: string;
  hash: string;
}

interface RightWalletPanelProps {
  onConnect: (publicKey: string) => void;
  onDisconnect: () => void;
}

export default function RightWalletPanel({ onConnect, onDisconnect }: RightWalletPanelProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [publicKey, setPublicKey] = useState<string>('');
  const [balance, setBalance] = useState<string>('0');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [network] = useState<'testnet' | 'mainnet'>('testnet');

  const shortKey = publicKey ? `${publicKey.slice(0, 4)}...${publicKey.slice(-4)}` : '';

  useEffect(() => {
    if (isConnected && publicKey) {
      loadBalance();
      loadTransactions();
    }
  }, [isConnected, publicKey]);

  const loadBalance = async () => {
    try {
      const balanceData = await stellar.getBalance(publicKey);
      setBalance(parseFloat(balanceData.xlm).toFixed(2));
    } catch (error) {
      console.error('Balance load error:', error);
    }
  };

  const loadTransactions = async () => {
    try {
      const txs = await stellar.getRecentTransactions(publicKey, 5);
      setTransactions(txs);
    } catch (error) {
      console.error('Transactions load error:', error);
    }
  };

  const handleConnect = async () => {
    if (isConnected) {
      // Disconnect
      stellar.disconnect();
      setIsConnected(false);
      setPublicKey('');
      setBalance('0');
      setTransactions([]);
      onDisconnect();
      return;
    }

    try {
      setLoading(true);
      const key = await stellar.connectWallet();
      setPublicKey(key);
      setIsConnected(true);
      onConnect(key);
    } catch (error: any) {
      console.error('Connection error:', error);
      alert(`Wallet bağlantısı başarısız:\n${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const copyAddress = async () => {
    await navigator.clipboard.writeText(publicKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins} mins ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    return `${diffDays} days ago`;
  };

  const formatTxType = (tx: Transaction) => {
    if (tx.type === 'payment') {
      if (tx.to === publicKey) return 'Received Payment';
      if (tx.from === publicKey) return 'Sent Payment';
    }
    return tx.type;
  };

  return (
    <div className="w-[320px] bg-black h-screen flex flex-col border-l border-white/5">
      {/* Header */}
      <div className="p-6 border-b border-white/5">
        <h2 className="text-lg font-semibold text-white mb-4">Wallet</h2>

        {/* Connect Button */}
        {!isConnected ? (
          <button
            onClick={handleConnect}
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg font-medium hover:opacity-90 transition-opacity web3-glow flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-solid border-white border-r-transparent"></div>
                Connecting...
              </>
            ) : (
              <>
                <FiWifi />
                Connect Wallet
              </>
            )}
          </button>
        ) : (
          <div className="space-y-3">
            <div className="bg-white/5 rounded-lg p-3 border border-blue-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-white/60">Connected</span>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-green-500">Active</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono">{shortKey}</span>
                <div className="flex gap-2">
                  <button
                    onClick={copyAddress}
                    className="p-1 hover:bg-white/10 rounded transition-colors"
                    title={copied ? 'Copied!' : 'Copy address'}
                  >
                    {copied ? (
                      <FiCheck className="text-green-400 text-sm" />
                    ) : (
                      <FiCopy className="text-white/60 text-sm" />
                    )}
                  </button>
                  <a
                    href={stellar.getExplorerLink(publicKey, 'account')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 hover:bg-white/10 rounded transition-colors"
                    title="View on Stellar Expert"
                  >
                    <FiExternalLink className="text-white/60 text-sm" />
                  </a>
                </div>
              </div>
            </div>

            <button
              onClick={handleConnect}
              className="w-full py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
            >
              <FiWifiOff />
              Disconnect
            </button>
          </div>
        )}
      </div>

      {/* Balance Section */}
      {isConnected && (
        <>
          <div className="p-6 border-b border-white/5">
            <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">
              Balance
            </h3>
            <div className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 rounded-lg p-4 border border-blue-500/20">
              <div className="text-3xl font-bold text-white mb-1">{balance}</div>
              <div className="text-sm text-white/60">XLM</div>
              <div className="text-xs text-white/40 mt-2">Stellar {network === 'testnet' ? 'Testnet' : 'Mainnet'}</div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-2 mt-4">
              <button className="py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-medium hover:bg-white/10 transition-colors">
                Deposit
              </button>
              <button className="py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-medium hover:bg-white/10 transition-colors">
                Withdraw
              </button>
            </div>
          </div>

          {/* Network Badge */}
          <div className="px-6 py-4 border-b border-white/5">
            <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">
              Network
            </h3>
            <div className="flex items-center gap-2">
              <div className="flex-1 py-2 px-3 rounded-lg bg-[#1DB954]/20 border border-[#1DB954]/30 text-xs font-medium text-[#1DB954]">
                {network === 'testnet' ? '🧪 Testnet' : '🌐 Mainnet'}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="flex-1 overflow-y-auto p-6">
            <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">
              Recent Activity
            </h3>
            {transactions.length === 0 ? (
              <div className="text-center py-8 text-white/40 text-sm">
                No transactions yet
              </div>
            ) : (
              <div className="space-y-3">
                {transactions.map((tx) => (
                  <a
                    key={tx.id}
                    href={stellar.getExplorerLink(tx.hash, 'tx')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-white/5 rounded-lg p-3 border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-1">
                      <span className="text-sm text-white">{formatTxType(tx)}</span>
                      <span
                        className={`text-sm font-medium ${
                          tx.to === publicKey ? 'text-green-500' : 'text-white/60'
                        }`}
                      >
                        {tx.amount ? `${tx.to === publicKey ? '+' : '-'}${parseFloat(tx.amount).toFixed(2)} ${tx.asset}` : '-'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white/40">{formatTime(tx.createdAt)}</span>
                      <FiExternalLink className="text-xs text-white/40" />
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* Not Connected State */}
      {!isConnected && (
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiWifiOff className="text-3xl text-white/40" />
            </div>
            <p className="text-sm text-white/60 mb-6">
              Connect your wallet to view balance and transactions
            </p>
            
            {/* Supported Wallets Info */}
            <div className="bg-white/5 rounded-lg p-4 border border-white/10 text-left">
              <p className="text-xs font-semibold text-white/60 mb-3">Supported Wallets:</p>
              <div className="grid grid-cols-2 gap-2 text-xs text-white/40">
                <div className="flex items-center gap-1">
                  <span className="text-[#1DB954]">✓</span> Freighter
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[#1DB954]">✓</span> xBull
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[#1DB954]">✓</span> Albedo
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[#1DB954]">✓</span> Rabet
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[#1DB954]">✓</span> Lobstr
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[#1DB954]">✓</span> Hana
                </div>
              </div>
              <p className="text-xs text-white/40 mt-3 text-center">
                Click "Connect Wallet" to choose
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
