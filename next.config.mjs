/** @type {import('next').NextConfig} */
const nextConfig = {
  // Exportação estática: gera HTML/CSS/JS puros em `out/`,
  // publicável como Static Site no Render (plano free, sem hibernação).
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
