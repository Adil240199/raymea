/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/raymea",
  assetPrefix: "/raymea/",
  images: { unoptimized: true },
};
module.exports = nextConfig;
