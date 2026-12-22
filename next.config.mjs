/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Tudo é estático: sem servidor e sem API. O build em produção gera a pasta out/.
  ...(process.env.NODE_ENV === "production" ? { output: "export", trailingSlash: true } : {}),
};

export default nextConfig;
