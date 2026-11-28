const transferOrigin = process.env.TRANSFER_API_ORIGIN || (
  process.env.NODE_ENV === 'development' ? 'http://localhost:5001' : undefined
);

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    if (!transferOrigin) return [];
    const origin = new URL(transferOrigin).origin;
    return [
      { source: '/api/upload', destination: `${origin}/api/upload` },
      { source: '/api/transfer/:path*', destination: `${origin}/api/transfer/:path*` },
      { source: '/api/download/:path*', destination: `${origin}/api/download/:path*` },
    ];
  },
};

module.exports = nextConfig;
