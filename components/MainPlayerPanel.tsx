'use client';

import { useState, useRef, useEffect } from 'react';
import { FiPlay, FiPause, FiVolume2, FiSearch } from 'react-icons/fi';
import BuyNFTModal from './BuyNFTModal';
import SwapTradeModal from './SwapTradeModal';
import ListBeatModal from './ListBeatModal';

interface Beat {
  id: number;
  title: string;
  producer: string;
  duration: string;
  bpm: number;
  genre: string;
}

const mockBeats: Record<number, Beat> = {
  1: { id: 1, title: 'Midnight Dreams', producer: 'DJ Stellar', duration: '3:24', bpm: 140, genre: 'Trap' },
  2: { id: 2, title: 'Cosmic Flow', producer: 'BeatMaker X', duration: '2:58', bpm: 128, genre: 'Hip Hop' },
  3: { id: 3, title: 'Neon Nights', producer: 'SynthWave', duration: '4:12', bpm: 85, genre: 'Lo-Fi' },
  4: { id: 4, title: 'Urban Pulse', producer: 'Metro Beats', duration: '3:45', bpm: 145, genre: 'Trap' },
  5: { id: 5, title: 'Stellar Vibes', producer: 'DJ Stellar', duration: '3:18', bpm: 120, genre: 'Hip Hop' },
  6: { id: 6, title: 'Galaxy Groove', producer: 'Space Beats', duration: '2:42', bpm: 130, genre: 'Electronic' },
};

interface MainPlayerPanelProps {
  selectedBeatId: number | null;
  publicKey: string | null;
  onPurchaseSuccess: () => void;
}

export default function MainPlayerPanel({ selectedBeatId, publicKey, onPurchaseSuccess }: MainPlayerPanelProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(204); // 3:24 in seconds
  const [volume, setVolume] = useState(70);
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [showSwapModal, setShowSwapModal] = useState(false);
  const [showListModal, setShowListModal] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const beat = selectedBeatId ? mockBeats[selectedBeatId] : mockBeats[1];

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, duration]);

  return (
    <div className="flex-1 bg-[#121218] h-screen overflow-y-auto">
      {/* Search Bar */}
      <div className="p-6 border-b border-white/5">
        <div className="relative">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            placeholder="Search beats, producers, genres..."
            className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-4 text-white placeholder-white/40 focus:outline-none focus:border-blue-500/50 transition-colors"
          />
        </div>
        <div className="flex gap-2 mt-4">
          <button className="px-4 py-1.5 rounded-full bg-[#1DB954] text-white text-sm font-medium">
            All
          </button>
          <button className="px-4 py-1.5 rounded-full bg-white/5 text-white/60 hover:bg-white/10 text-sm font-medium transition-colors">
            Trap
          </button>
          <button className="px-4 py-1.5 rounded-full bg-white/5 text-white/60 hover:bg-white/10 text-sm font-medium transition-colors">
            Hip Hop
          </button>
          <button className="px-4 py-1.5 rounded-full bg-white/5 text-white/60 hover:bg-white/10 text-sm font-medium transition-colors">
            Lo-Fi
          </button>
        </div>
      </div>

      {/* Beat Detail Card */}
      <div className="p-6">
        <div className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 rounded-2xl p-8 border border-blue-500/20">
          <div className="flex gap-6">
            {/* Cover Art */}
            <div className="w-64 h-64 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-6xl web3-glow">
              🎵
            </div>

            {/* Beat Info */}
            <div className="flex-1">
              <h2 className="text-4xl font-bold text-white mb-2">{beat.title}</h2>
              <p className="text-xl text-white/60 mb-6">by {beat.producer}</p>

              <div className="flex gap-4 mb-8">
                <span className="px-3 py-1 bg-white/10 rounded-full text-sm">
                  {beat.bpm} BPM
                </span>
                <span className="px-3 py-1 bg-white/10 rounded-full text-sm">
                  {beat.genre}
                </span>
                <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full text-sm font-medium">
                  NFT Available
                </span>
              </div>

              {/* Player Controls */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={togglePlay}
                    className="w-14 h-14 bg-[#1DB954] rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                  >
                    {isPlaying ? (
                      <FiPause className="text-2xl text-black" />
                    ) : (
                      <FiPlay className="text-2xl text-black ml-1" />
                    )}
                  </button>

                  <div className="flex-1">
                    <input
                      type="range"
                      min="0"
                      max={duration}
                      value={currentTime}
                      onChange={(e) => setCurrentTime(Number(e.target.value))}
                      className="w-full h-1 bg-white/20 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
                    />
                    <div className="flex justify-between text-xs text-white/40 mt-1">
                      <span>{formatTime(currentTime)}</span>
                      <span>{beat.duration}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <FiVolume2 className="text-white/60" />
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      className="w-24 h-1 bg-white/20 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex gap-3 mt-8">
                <button 
                  onClick={() => setShowBuyModal(true)}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg font-medium hover:opacity-90 transition-opacity web3-glow"
                >
                  Buy as NFT
                </button>
                <button 
                  onClick={() => setShowSwapModal(true)}
                  className="px-6 py-3 bg-white/5 border border-white/10 rounded-lg font-medium hover:bg-white/10 transition-colors"
                >
                  Swap / Trade
                </button>
                <button 
                  onClick={() => setShowListModal(true)}
                  className="px-6 py-3 bg-white/5 border border-white/10 rounded-lg font-medium hover:bg-white/10 transition-colors"
                >
                  List Your Beat
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="bg-white/5 rounded-xl p-4 border border-white/5">
            <div className="text-2xl mb-2">⚡</div>
            <div className="text-sm text-white/60">Instant Settlement</div>
            <div className="text-lg font-semibold mt-1">3-5 seconds</div>
          </div>
          <div className="bg-white/5 rounded-xl p-4 border border-white/5">
            <div className="text-2xl mb-2">💎</div>
            <div className="text-sm text-white/60">NFT Royalties</div>
            <div className="text-lg font-semibold mt-1">10% to Artist</div>
          </div>
          <div className="bg-white/5 rounded-xl p-4 border border-white/5">
            <div className="text-2xl mb-2">🔒</div>
            <div className="text-sm text-white/60">Blockchain Verified</div>
            <div className="text-lg font-semibold mt-1">Stellar Network</div>
          </div>
        </div>
      </div>

      {/* Buy NFT Modal */}
      <BuyNFTModal
        isOpen={showBuyModal}
        onClose={() => setShowBuyModal(false)}
        beat={beat}
        publicKey={publicKey}
        onSuccess={onPurchaseSuccess}
      />

      {/* Swap/Trade Modal */}
      <SwapTradeModal
        isOpen={showSwapModal}
        onClose={() => setShowSwapModal(false)}
        beat={beat}
      />

      {/* List Beat Modal */}
      <ListBeatModal
        isOpen={showListModal}
        onClose={() => setShowListModal(false)}
      />
    </div>
  );
}
