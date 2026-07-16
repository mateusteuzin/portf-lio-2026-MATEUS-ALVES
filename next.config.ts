import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repositoryBasePath = "/portf-lio-2026-MATEUS-ALVES";

const nextConfig: NextConfig = {
  output: isGitHubPages ? "export" : undefined,
  basePath: "",
  assetPrefix: isGitHubPages ? repositoryBasePath : undefined,
  trailingSlash: isGitHubPages,
};

export default nextConfig;
