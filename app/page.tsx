/**
 * Beatellar - Web3 Music Platform
 * 
 * A Spotify-inspired interface for discovering, listening, and trading beats as NFTs
 * Built on Stellar blockchain
 */

'use client';

import { useState } from 'react';
import LeftSidebar from '@/components/LeftSidebar';
import MainPlayerPanel from '@/components/MainPlayerPanel';
import RightWalletPanel from '@/components/RightWalletPanel';

export default function Home() {
  const [selectedBeat, setSelectedBeat] = useState<number | null>(1);
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleWalletConnect = (key: string) => {
    setPublicKey(key);
  };

  const handleWalletDisconnect = () => {
    setPublicKey(null);
  };

  const handlePurchaseSuccess = () => {
    // Refresh wallet balance and transactions
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="flex h-screen bg-[#0B0B0F] overflow-hidden">
      {/* Left Sidebar - Fixed width */}
      <LeftSidebar selectedBeat={selectedBeat} onBeatSelect={setSelectedBeat} />

      {/* Main Player Panel - Fluid */}
      <MainPlayerPanel 
        selectedBeatId={selectedBeat} 
        publicKey={publicKey}
        onPurchaseSuccess={handlePurchaseSuccess}
      />

      {/* Right Wallet Panel - Fixed width */}
      <RightWalletPanel 
        key={refreshKey}
        onConnect={handleWalletConnect}
        onDisconnect={handleWalletDisconnect}
      />
    </div>
  );
}
