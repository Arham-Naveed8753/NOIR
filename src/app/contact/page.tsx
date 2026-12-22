import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHead } from "@/components/layout/PageHead";
import { StudioClock } from "@/components/layout/StudioClock";
import { Reveal } from "@/components/motion/Reveal";
import { SocialLink } from "@/components/ui/SocialLink";
import { site, socials } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import "@/styles/contact.css";

export const metadata = pageMetadata({
  title: "Contact us",
  description: "Start a project with NOIR®. Five quick questions, and a reply in two working days.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHead
        className="ct-head"
        eyebrow="Contact us"
        title="Let's turn something on."
        highlight="ON."
      >
        Five quick questions. The more we know, the sharper our first reply.
      </PageHead>
      <section className="ct-main" aria-label="Contact form">
        <div className="n-wrap ct-grid">
          <ContactForm />
          <aside className="ct-side" aria-label="Other ways to reach us">
            <Reveal className="ct-card">
              <p className="ct-k">Email</p>
              <Link className="ct-v ct-link" href={site.emailHref}>
                {site.email}
              </Link>
              <p className="ct-k">Phone</p>
              <p className="ct-v">{site.phone}</p>
              <p className="ct-k">Studio</p>
              <p className="ct-v">
                {site.address[0]}
                <br />
                {site.address[1]}
              </p>
              <p className="ct-k">Right now</p>
              <p className="ct-v ct-now">
                <i className="ct-pulse" aria-hidden="true" />
                <StudioClock />
                &nbsp; Pakistan Time
              </p>
            </Reveal>
            <Reveal className="ct-card" order={1}>
              <p className="ct-k">Follow</p>
              <div className="ct-soclist">
                {socials.map((social) => (
                  <SocialLink key={social.label} {...social} />
                ))}
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
