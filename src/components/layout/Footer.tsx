import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUp, ArrowUpRight } from "@/components/ui/icons";
import { SocialLink } from "@/components/ui/SocialLink";
import { Wordmark } from "@/components/ui/Wordmark";
import { legal, pages, site, socials } from "@/content/site";
import { StudioClock } from "./StudioClock";

/** Place in the entrance the footer has on the home page. */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

export function Footer() {
  const [emailUser, emailDomain] = site.email.split("@");
  return (
    <footer className="n-footer" data-theme="dark" style={{ background: "#000", color: "#fff" }}>
      <div className="n-wrap n-fwrap">
        <div className="n-ftop">
          <div className="n-fcta n-capfade">
            <p className="n-feyebrow">Got an idea worth lighting?</p>
            <Link className="n-fmail" href={site.emailHref}>
              <span>
                {emailUser}@<wbr />
                {emailDomain}
              </span>
              <span className="n-fmailgo">
                <ArrowUpRight />
              </span>
            </Link>
          </div>
          <nav className="n-fcol n-capfade" style={order(1)} aria-label="Footer pages">
            <p className="n-fhead">Explore</p>
            <ul className="n-fpages">
              {pages.map((page, i) => (
                <li key={page.href}>
                  <Link className="n-fpage" href={page.href}>
                    <span className="n-fnum">{`0${i + 1}`}</span>
                    <span className="n-flabel">{page.label}</span>
                    <span className="n-farrow">
                      <ArrowRight />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="n-fcol n-capfade" style={order(2)}>
            <p className="n-fhead">Follow</p>
            <ul className="n-fsocials">
              {socials.map((social) => (
                <li key={social.label}>
                  <SocialLink {...social} />
                </li>
              ))}
            </ul>
          </div>
          <div className="n-fcol n-capfade" style={order(3)}>
            <p className="n-fhead">Studio</p>
            <p className="n-fstudio">
              {site.address[0]}
              <br />
              {site.address[1]}
            </p>
            <p className="n-fclock">
              <i className="n-fdot" aria-hidden="true" />
              <StudioClock />
              &nbsp;local time
            </p>
          </div>
        </div>
        <div className="n-fmark" style={{ overflow: "hidden" }}>
          <Wordmark cut size="min(calc((100vw - 48px) / 4.3), 318px)" />
        </div>
        <div className="n-fbottom">
          <p>{site.copyright}</p>
          <div className="n-flegal">
            {legal.map((link) => (
              <a key={link.label} className="n-fsmall" href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <a className="n-ftop-btn" href="#top">
            <span>Back to top</span>
            <span className="n-fup">
              <ArrowUp />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
