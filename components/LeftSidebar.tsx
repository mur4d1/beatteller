'use client';

import { FiHome, FiCompass, FiShoppingBag, FiMusic } from 'react-icons/fi';

interface LeftSidebarProps {
  selectedBeat: number | null;
  onBeatSelect: (id: number) => void;
}

const mockPlaylists = [
  { id: 1, name: 'Trending Beats', count: 24 },
  { id: 2, name: 'Hip Hop Essentials', count: 18 },
  { id: 3, name: 'Lo-Fi Vibes', count: 32 },
  { id: 4, name: 'Trap Heat', count: 15 },
];

const mockBeats = [
  { id: 1, title: 'Midnight Dreams', producer: 'DJ Stellar', duration: '3:24', bpm: 140, genre: 'Trap' },
  { id: 2, title: 'Cosmic Flow', producer: 'BeatMaker X', duration: '2:58', bpm: 128, genre: 'Hip Hop' },
  { id: 3, title: 'Neon Nights', producer: 'SynthWave', duration: '4:12', bpm: 85, genre: 'Lo-Fi' },
  { id: 4, title: 'Urban Pulse', producer: 'Metro Beats', duration: '3:45', bpm: 145, genre: 'Trap' },
  { id: 5, title: 'Stellar Vibes', producer: 'DJ Stellar', duration: '3:18', bpm: 120, genre: 'Hip Hop' },
  { id: 6, title: 'Galaxy Groove', producer: 'Space Beats', duration: '2:42', bpm: 130, genre: 'Electronic' },
];

export default function LeftSidebar({ selectedBeat, onBeatSelect }: LeftSidebarProps) {
  return (
    <div className="w-[280px] bg-black h-screen flex flex-col border-r border-white/5">
      {/* Logo */}
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
            <img 
              src="/logo.png" 
              alt="Beatellar Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            Beatellar
          </h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="px-3 mb-6">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-colors mb-2">
          <FiHome className="text-xl" />
          <span className="font-medium">Home</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-white/60 hover:bg-white/5 hover:text-white transition-colors mb-2">
          <FiCompass className="text-xl" />
          <span className="font-medium">Discover</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-white/60 hover:bg-white/5 hover:text-white transition-colors mb-2">
          <FiShoppingBag className="text-xl" />
          <span className="font-medium">Market</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-white/60 hover:bg-white/5 hover:text-white transition-colors">
          <FiMusic className="text-xl" />
          <span className="font-medium">Library</span>
        </button>
      </nav>

      {/* Playlists */}
      <div className="px-3 mb-4">
        <h2 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3 px-3">
          Playlists
        </h2>
        <div className="space-y-1">
          {mockPlaylists.map((playlist) => (
            <button
              key={playlist.id}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-white/60 hover:bg-white/5 hover:text-white transition-colors text-sm"
            >
              <span>{playlist.name}</span>
              <span className="text-xs text-white/40">{playlist.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Beat List */}
      <div className="flex-1 overflow-y-auto px-3">
        <h2 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3 px-3">
          Beats
        </h2>
        <div className="space-y-1">
          {mockBeats.map((beat) => (
            <button
              key={beat.id}
              onClick={() => onBeatSelect(beat.id)}
              className={`w-full px-3 py-2 rounded-lg transition-colors text-left ${
                selectedBeat === beat.id
                  ? 'bg-white/10 text-white'
                  : 'text-white/60 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="font-medium text-sm">{beat.title}</div>
              <div className="text-xs text-white/40 flex items-center gap-2 mt-1">
                <span>{beat.producer}</span>
                <span>•</span>
                <span>{beat.duration}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
