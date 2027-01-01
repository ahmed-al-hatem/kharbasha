import createMDX from "@next/mdx";
export default createMDX()({
  transpilePackages: ["@kharbasha/ui", "@kharbasha/tokens"],
  pageExtensions: ["tsx", "ts", "mdx"],
  experimental: {
    cpus: 3,
    // Remind during next dev/build when a newer stable Next.js is out (next upgrade --agent).
    agentUpgrade: "latest",
  },
  devIndicators: false,
});
