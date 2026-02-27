/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: isProd ? '/sfa-solutions' : '',
  assetPrefix: isProd ? '/sfa-solutions/' : '',
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
