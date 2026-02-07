/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
    typedRoutes: false, // Disable typed routes to avoid conflicts
  },
  transpilePackages: [
    // Add any packages that need transpilation
  ],
  // Enable trailing slash for better SEO and cleaner URLs
  trailingSlash: false,
  
  // Optimize images if needed
  images: {
    domains: ['localhost', 'your-domain.com'], // Add your domain here
  },
  
  // Support for environment variables
  env: {
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1',
    NEXT_PUBLIC_BETTER_AUTH_URL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || 'http://localhost:8000',
  },
};

module.exports = nextConfig;
