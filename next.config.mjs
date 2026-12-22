/** @type {import('next').NextConfig} */
// PAGES_BASE=/vitrazh — збірка для попереднього перегляду на GitHub Pages (сайт у підпапці)
const base = process.env.PAGES_BASE || "";
const nextConfig = {
  output: "export",
  ...(base ? { basePath: base } : {}),
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
