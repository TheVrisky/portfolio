
import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",

  basePath: process.env.GITHUB_ACTIONS ? "/portfolio" : "",

  images: {
    unoptimized: true,
  },

  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
