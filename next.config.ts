import type { NextConfig } from "next";

// cacheComponents stays off: every page is static, and it keeps visited pages hidden in the DOM,
// which would throw off ScrollTrigger measurements.
const nextConfig: NextConfig = {
  // 90 for the full-bleed stills: dark gradients band at the default 75
  images: { qualities: [75, 90] },
};

export default nextConfig;
