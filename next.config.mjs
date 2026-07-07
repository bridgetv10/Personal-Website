/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the built site is plain HTML/JS/CSS that deploys to
  // Vercel, GitHub Pages, Netlify, or actual Neocities.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
