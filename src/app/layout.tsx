import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { SiteShell } from "@/components/layout/SiteShell";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SpeedLimitedScroll } from "@/components/motion/SpeedLimitedScroll";
import { site } from "@/content/site";
import { anybody, inter } from "./fonts";
import "@/styles/tokens.css";
import "@/styles/components.css";
import "@/styles/site.css";
import "@/styles/page.css";

export const metadata: Metadata = {
  title: { default: "NOIR® | Creative studio", template: "%s | NOIR®" },
  description: site.description,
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
