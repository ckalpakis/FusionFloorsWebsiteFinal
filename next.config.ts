import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Middleware combines slash normalization with host and legacy redirects.
  skipTrailingSlashRedirect: true,
  // Nodemailer talks to SMTP from Node. Bundling it breaks those built-ins.
  serverExternalPackages: ["nodemailer"],
};

export default nextConfig;
