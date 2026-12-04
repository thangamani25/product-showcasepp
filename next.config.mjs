/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === "production";

// Static export for the product-showcasepp GitHub Pages project site.
const nextConfig = {
  output: "export",
  basePath: isProd ? "/product-showcasepp" : "",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
