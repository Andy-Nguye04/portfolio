/** @type {import('next').NextConfig} */
const nextConfig = {
  // The portfolio is one hand-built page (public/index.html, three.js scene included).
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/index.html" }] };
  },
  // Pages from the old Spotify-style site
  async redirects() {
    return ["/about", "/contact", "/experience", "/projects", "/projects/:slug*"].map((source) => ({
      source,
      destination: "/",
      permanent: false,
    }));
  },
};

export default nextConfig;
