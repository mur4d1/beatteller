import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Beatellar - Web3 Music Platform',
  description: 'Discover, listen, and trade beats as NFTs on Stellar blockchain',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0B0B0F] text-white">{children}</body>
    </html>
  );
}