/** @type {import('next').NextConfig} */
const nextConfig = {
  images:{
    remotePatterns:[
      {
        protocol:'https',
        hostname:'images.unsplash.com',
      },
      {
        protocol:'https',
        hostname:'plus.unsplash.com',
      }
    ]
  }
  /* config options here */
  // reactCompiler: true,
};

export default nextConfig;
