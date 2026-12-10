/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export → `out/` folder. Works on any static host (Render Static Site, Netlify, GitHub Pages…).
  output: "export",
  // Emit /products/index.html instead of /products.html so every static host resolves clean URLs.
  trailingSlash: true,
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
