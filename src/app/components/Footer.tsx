import "@/app/style/footer.css";
import Image from "next/image";
import Link from "next/link";
import { FaPhone } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";
import { FaLocationDot, FaRegClock } from "react-icons/fa6";
import { Row, Col } from "react-bootstrap";
import { MdCopyright } from "react-icons/md";
import {
  SITE_CONTACT,
  SITE_PATHS,
  SITE_SOCIAL_LINKS,
} from "@/shared/siteConfig";

/* Site footer — the /home2 design, sitewide since the 26 Oct 2026 go-live
   (owner: "new header and footer design … on our complete website"):
   rounded top corners, trust badges under the contact details, a Free
   Website link in the Others column (the header has no Free Website menu),
   and the social links sharing the copyright row (with the legal links
   next to the copyright since 16 Dec 2026). `christmas` (homepage
   only, owner 1 Dec 2026) adds a Christmas tree with gifts and a Santa
   sitting to its right, both on the divider, bottom right (the snow mound
   and string lights were dropped the same day). */

/* Locations column (16 Dec 2026): each city hub as a plain link on every
   page. The header's mega-menu panels mount after load, so crawlers that
   don't run JavaScript (Bing, AI tools) only find city pages here. A
   full-width row of all 12 city pages was replaced the same day (owner:
   not good UI); the hubs link their own SEO, PPC and web design pages.
   Philadelphia SEO keeps the footer link it had in the Services column. */
const FOOTER_LOCATIONS: [string, string][] = [
  ["Delaware", "/services/delaware/digital-marketing"],
  ["Wilmington, DE", "/services/wilmington/digital-marketing"],
  ["Philadelphia", "/services/philadelphia/digital-marketing"],
  ["Philadelphia SEO", "/services/philadelphia/local-seo"],
  ["New York City", "/services/nyc/digital-marketing"],
  ["Florida", "/services/florida/digital-marketing"],
  ["Dallas–Fort Worth", "/services/dallas-fort-worth/digital-marketing-agency"],
];

function Footer({ christmas = false }: { christmas?: boolean }) {
  const badges = (
    <div className="d-flex align-items-center gap-3 flex-wrap">
      {/* Self-hosted copy of the Clutch badge — the live
          clutch.co/share/badges iframe sits behind a Cloudflare
          bot challenge and intermittently renders broken. */}
      <a
        className="mt-4"
        href="https://clutch.co/profile/zonic-media?badge=11431"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Image
          className="footer-clutch-badge"
          src="/images/clutch-top-company-2026.png"
          width={85}
          height={85}
          alt="Top Clutch Digital Marketing Company Delaware 2026"
          style={{ objectFit: "contain" }}
        />
      </a>
      <div className="mt-4">
        {/* Not linked: businessfirms.co/company/zonic-media returns 500, and
            this footer link counted as 289 broken external links in Semrush
            (27 Nov 2026). Local 6.7 KB WebP instead of the 828 KB PNG
            hot-linked from businessfirms.co, which every page downloaded
            before the hero painted (Sept 2026 CWV work). Lazy-loaded below
            the fold. */}
        <Image
          width={85}
          height={85}
          loading="lazy"
          alt="BusinessFirms certified digital marketing company badge"
          src="/images/badges/businessfirms-certified.webp"
        />
      </div>
      <Image
        className="footer-yelp-badge mt-4"
        width={85}
        height={85}
        src="/images/Partner.webp"
        alt="Yelp Advertising Partner"
      />
      <a
        href="https://www.trustpilot.com/review/zonicllc.com"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4"
      >
        <Image
          className="footer-trustpilot-badge"
          width={110}
          height={51}
          src="/images/Trustpilot-Logo.png"
          alt="Trustpilot Reviews"
        />
      </a>
    </div>
  );

  const socials = (
    <div className="footer-socials">
      <ul>
        {SITE_SOCIAL_LINKS.map((social) => (
          <li key={social.label}>
            <Link href={social.href} target="_blank" rel="noopener noreferrer">
              {social.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <>
      <footer
        className="footer-wrapper footer-wrapper--compact footer-wrapper--rounded"
      >
        <div
          className={`footer-upper-content${christmas ? " footer-upper-content--xmas" : ""}`}
        >
          <Row className="justify-content-between g-5 g-lg-0">
            <Col xs={12} lg={5}>
              {/* No office location here; the registered address stays in
                  the contact list below (owner, 27 Nov 2026). Matches the
                  homepage's home services and contractors positioning. */}
              <p className="footer-zonic-desc">
                Zonic Media is a results-driven digital marketing agency for
                home services businesses and contractors across the United
                States, providing web design, local SEO, Google Business Profile
                optimization, and PPC services. We create user-friendly digital
                experiences that strengthen brands, increase visibility,
                generate leads, and deliver long-term measurable growth.
              </p>

              <ul className="footer-contact-info">
                <li>
                  <FaPhone size={20} />
                  <Link href={SITE_CONTACT.phoneHref}>
                    {SITE_CONTACT.phoneDisplay}
                  </Link>
                </li>
                <li>
                  <IoMdMail size={20} />
                  <Link href={SITE_CONTACT.emailHref}>
                    {SITE_CONTACT.email}
                  </Link>
                </li>
                <li>
                  <FaLocationDot size={20} />
                  <Link
                    href={SITE_CONTACT.mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {SITE_CONTACT.address}
                  </Link>
                </li>
                <li>
                  <FaRegClock size={20} />
                  <span>Mon – Fri &nbsp;|&nbsp; 9 AM – 5 PM</span>
                </li>
              </ul>
              {badges}
            </Col>

            <Col xs={12} lg={6}>
              <div className="footer-menus">
                <ul>
                  <li className="footer-menus-head">Services</li>
                  <li>
                    <Link href="/services/web-design">Web Design</Link>
                  </li>

                  <li>
                    <Link href="/services/gbp-reinstatement-service">
                      GMB Reinstatement
                    </Link>
                  </li>
                  <li>
                    <Link href="/services/gmb-verification-help">
                      GMB Verification
                    </Link>
                  </li>
                  <li>
                    <Link href="/local-seo-google-business-optimization">
                      GBP Optimization
                    </Link>
                  </li>
                  <li>
                    <Link href="/google-maps-business-ranking-tool-online">
                      Google Maps Rank Checker
                    </Link>
                  </li>
                  <li>
                    <Link href="/services/google-ads">Pay Per Click (PPC)</Link>
                  </li>
                  {/* Sitewide link to the LSA page (16 Dec 2026): it had
                      ~14 links in page text and sat at position 53. */}
                  <li>
                    <Link href="/services/local-service-ads-agency">
                      Local Service Ads
                    </Link>
                  </li>
                  <li>
                    <Link href="/services/local-seo-for-home-services">
                      Local SEO
                    </Link>
                  </li>
                  <li>
                    <Link href="/services/seo-services">SEO Services</Link>
                  </li>
                  <li>
                    <Link href="/services/local-seo-packages">
                      Local SEO Packages
                    </Link>
                  </li>
                  <li>
                    <Link href="/services/white-label-services">
                      White-Label Services
                    </Link>
                  </li>
                </ul>

                <ul>
                  <li className="footer-menus-head">Locations</li>
                  {FOOTER_LOCATIONS.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href}>{label}</Link>
                    </li>
                  ))}
                </ul>

                <ul>
                  <li className="footer-menus-head">Others</li>
                  <li>
                    <Link href={SITE_PATHS.about}>About Us</Link>
                  </li>
                  <li>
                    <Link href={SITE_PATHS.services}>Services</Link>
                  </li>
                  <li>
                    <Link href="/services/launchpad">Launchpad</Link>
                  </li>
                  <li>
                    <Link href="/website-design-agency-us/offer">
                      Free Website
                    </Link>
                  </li>
                  <li>
                    <Link href={SITE_PATHS.blogs}>Blog</Link>
                  </li>
                  <li>
                    <Link href={SITE_PATHS.contact}>Contact Us</Link>
                  </li>
                </ul>

              </div>
            </Col>
          </Row>

          {christmas && (
            <div className="footer-xmas" aria-hidden="true">
              <Image
                className="footer-xmas-tree"
                src="/images/christmas/tree-gifts.webp"
                alt=""
                width={239}
                height={360}
                sizes="160px"
                loading="lazy"
              />
              <Image
                className="footer-xmas-santa"
                src="/images/christmas/santa-sitting-3.webp"
                alt=""
                width={266}
                height={300}
                sizes="140px"
                loading="lazy"
              />
            </div>
          )}
        </div>

        <div className="footer-copyright footer-copyright--row mt-4">
          {socials}
          {/* Legal links sit just left of the copyright (owner, 16 Dec 2026);
              they were a fourth menu column. */}
          <div className="footer-legal-row">
            <ul className="footer-legal">
              <li>
                <Link href={SITE_PATHS.terms}>Terms & Condition</Link>
              </li>
              <li>
                <Link href={SITE_PATHS.privacy}>Privacy Policy</Link>
              </li>
              <li>
                <Link href={SITE_PATHS.refund}>Refund Policy</Link>
              </li>
              {/* Google's third-party policy (support.google.com/business/
                  answer/7353941) asks agencies that manage Business Profiles
                  to link this notice from a clearly discoverable place, such
                  as the footer (17 Dec 2026). */}
              <li>
                <a
                  href="https://support.google.com/business/answer/7163406"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Working With a Third Party (Google)
                </a>
              </li>
            </ul>
            <p className="text-white d-flex align-item-center gap-1">
              <MdCopyright /> 2026 . All Rights Reserved
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
