import createMDX from "@next/mdx";
export default createMDX()({
  transpilePackages: ["@kharbasha/ui", "@kharbasha/tokens"],
  pageExtensions: ["tsx", "ts", "mdx"],
  experimental: { cpus: 3 },
  devIndicators: false,
});
