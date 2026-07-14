/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export so the site can be hosted on GitHub Pages.
  output: "export",

  // GitHub Pages doesn't support the Next.js image optimizer.
  images: { unoptimized: true },

  // If you deploy to https://<user>.github.io/<repo>/ set basePath to "/<repo>".
  // For a user/custom-domain site (root), leave this empty.
  // basePath: "/portfolio",

  trailingSlash: true,
};

export default nextConfig;
