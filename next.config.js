/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NFT_ISSUER_PUBLIC_KEY: process.env.NFT_ISSUER_PUBLIC_KEY,
    NFT_ISSUER_SECRET_KEY: process.env.NFT_ISSUER_SECRET_KEY,
  },
  webpack: (config) => {
    config.externals.push('pino-pretty', 'lokijs', 'encoding');
    return config;
  },
}

module.exports = nextConfig