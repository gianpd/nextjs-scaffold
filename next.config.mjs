/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Keep this minimal; enable as needed.
    // serverActions: { allowedOrigins: ['*'] },
  },
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: false,
  },
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    },
  ],
};

export default nextConfig;
