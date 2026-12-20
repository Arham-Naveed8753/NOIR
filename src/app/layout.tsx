import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { SiteShell } from "@/components/layout/SiteShell";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SpeedLimitedScroll } from "@/components/motion/SpeedLimitedScroll";
import { site } from "@/content/site";
import { isLaunched, siteUrl } from "@/lib/seo";
import { anybody, inter } from "./fonts";
import "@/styles/tokens.css";
import "@/styles/components.css";
import "@/styles/site.css";
import "@/styles/page.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  robots: isLaunched ? undefined : { index: false },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${anybody.variable} ${inter.variable}`}>
      <body>
        <MotionProvider>
          <SpeedLimitedScroll />
          <SiteShell>
            <main>{children}</main>
            <Footer />
          </SiteShell>
        </MotionProvider>
      </body>
    </html>
  );
}
