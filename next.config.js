/** @type {import('next').NextConfig} */
const repositoryName = process.env.GITHUB_REPOSITORY?.split("/").pop();
const isGitHubUserSite = repositoryName?.toLowerCase().endsWith(".github.io");
const basePath =
  repositoryName && !isGitHubUserSite ? `/${repositoryName}` : "";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath
  },
  images: {
    unoptimized: true
  }
};

module.exports = nextConfig;
