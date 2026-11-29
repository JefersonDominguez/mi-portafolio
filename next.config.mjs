/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'fupijvuwqdwjfelpehcz.supabase.co',
        pathname: '/storage/v1/object/public/project-images/**',
      },
    ],
  },
};

export default nextConfig;
