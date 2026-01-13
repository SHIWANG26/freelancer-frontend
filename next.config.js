/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'],
  },
  // Remove the experimental.serverActions (not needed in Next.js 14)
}

module.exports = nextConfig
