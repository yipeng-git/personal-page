import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * GitHub project pages: https://<user>.github.io/<repo>/
 * Override with NEXT_PUBLIC_BASE_PATH (e.g. "" for custom domain / user site).
 */
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.GITHUB_ACTIONS && repoName ? `/${repoName}` : "");

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
