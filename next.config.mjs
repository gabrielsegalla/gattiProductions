/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.wixstatic.com",
      },
      {
        protocol: "https",
        hostname: "gattiphotos.s3.us-east-2.amazonaws.com",
      },
    ],
  },
};



export default nextConfig;
