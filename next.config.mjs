/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'eadn-wc05-16378574.nxedge.io'
      }
    ]
  }
};

export default nextConfig;
