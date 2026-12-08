/** @type {import('next').NextConfig} */
const nextConfig = {
  // Old Spotify-style routes now live as sections on the home page.
  async redirects() {
    return [
      { source: "/projects", destination: "/#projects", permanent: true },
      { source: "/projects/:slug", destination: "/#projects", permanent: true },
      { source: "/experience", destination: "/#experience", permanent: true },
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
