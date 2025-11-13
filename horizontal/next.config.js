/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: false,
  },
  compiler: {
    removeConsole: false,
  },
}

module.exports = nextConfig
