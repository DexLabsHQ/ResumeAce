/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode for better dev experience
  reactStrictMode: true,

  // Optimise images (add domains if you later load remote images)
  images: {
    domains: [],
  },
};

export default nextConfig;
