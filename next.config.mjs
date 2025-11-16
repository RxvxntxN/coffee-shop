/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",       // leave empty for default
        pathname: "/**" // allow all paths
      },
    ],
  },
  /* other config options */
  reactCompiler: true,
};

export default nextConfig;
