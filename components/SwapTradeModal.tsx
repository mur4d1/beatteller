'use client';

import { FiX } from 'react-icons/fi';

interface SwapTradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  beat: {
    id: number;
    title: string;
    producer: string;
  };
}

export default function SwapTradeModal({ isOpen, onClose, beat }: SwapTradeModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#121218] rounded-2xl border border-white/10 max-w-md w-full overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <h2 className="text-xl font-bold text-white">Swap / Trade NFT</h2>
          <button onClick={onClose} className="text-white/60 hover:text-white transition-colors">
            <FiX className="text-2xl" />
          </button>
        </div>

        <div className="p-6 text-center">
          <div className="text-6xl mb-4">🔄</div>
          <h3 className="text-xl font-bold text-white mb-2">Coming Soon!</h3>
          <p className="text-white/60 mb-6">
            NFT swap and trading features will be available soon. You'll be able to trade your beats with other collectors.
          </p>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
