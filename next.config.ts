import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Project details live on the main page now, so keep old links working
  async redirects() {
    return [
      { source: '/projects', destination: '/#projects', permanent: false },
      { source: '/projects/:id', destination: '/#:id', permanent: false },
    ]
  },
}

export default nextConfig
