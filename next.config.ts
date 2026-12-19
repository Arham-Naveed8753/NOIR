import type { NextConfig } from "next";

// cacheComponents stays off: every page is static, and it keeps visited pages hidden in the DOM,
// which would throw off ScrollTrigger measurements.
const nextConfig: NextConfig = {};

export default nextConfig;
