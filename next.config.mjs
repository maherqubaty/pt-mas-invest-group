/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "/pt-mas-invest-group",
  trailingSlash: true,
  poweredByHeader: false,
  images: { unoptimized: true }
};

export default nextConfig;
