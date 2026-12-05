/** @type {import('next').NextConfig} */
const nextConfig = {
  // Gera .next/standalone, usado pela imagem Docker.
  output: "standalone",
  poweredByHeader: false,
  images: {
    qualities: [75, 90],
  },
  async redirects() {
    return [
      { source: "/store", destination: "/store/produtos", permanent: false },
      { source: "/produto", destination: "/store/produtos", permanent: false },
    ];
  },
};

export default nextConfig;
