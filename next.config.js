/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/aray_brochure",
  assetPrefix: "/aray_brochure/",
  images: { unoptimized: true },
};
module.exports = nextConfig;
