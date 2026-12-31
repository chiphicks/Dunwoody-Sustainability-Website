import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { ContactEmail } from "@/components/contact";
import { Nav, type NavPage } from "@/components/nav";
import { SearchIcon } from "@/components/search";
import { VisitorCounter } from "@/components/visitor-counter";
import { allGuides, site } from "@/lib/content";
import { BUSINESS_SECTIONS, OFFICES_SECTION, POLICY_SECTIONS, type Section } from "@/lib/sections";
import logo from "./icon.svg";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font" });

const sectionLinks = (page: string, sections: readonly Section[]) =>
  sections.map(({ id, title }) => ({ href: `${page}#${id}`, label: title }));

// The tabs along the top. One with a menu gets a drop-down.
const PAGES: NavPage[] = [
  { href: "/", label: "Home" },
  { href: "/learn", label: "Learn", menu: allGuides.map(({ id, title }) => ({ href: `/learn/${id}`, label: title })) },
  { href: "/events", label: "Events" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/local-shops", label: "Green Businesses", menu: sectionLinks("/local-shops", BUSINESS_SECTIONS) },
  {
    href: "/policy-and-grants",
    label: "Policy & Grants",
    menu: sectionLinks("/policy-and-grants", [...POLICY_SECTIONS, OFFICES_SECTION]),
  },
  { href: "/news-and-stories", label: "News & Stories" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about-me", label: "About Anne" },
];

export const metadata: Metadata = {
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description:
    "Events, guides, grants, businesses and ways to get involved in sustainability in Dunwoody, Georgia and nearby cities.",
  // Keeps search engines away until "launched" is set to true in content/site.json.
  robots: site.launched ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={figtree.variable}>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <header className="site-header">
          <div className="wrap">
            <Link href="/" className="site-name">
              <Image src={logo} alt="" width={40} height={40} />
              {site.name}
            </Link>
            <SearchIcon />
            <Nav pages={PAGES} />
          </div>
        </header>
        <main id="content" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap">
            <p>
              <strong>{site.name}</strong>. Created by <Link href="/about-me">{site.contact.fullName}</Link>. This is an
              independent community project, not an official City of Dunwoody website.
            </p>
            <p>
              This site is for general information only and isn&apos;t legal, tax, financial or professional advice. Events,
              hours, prices, grants and laws can change, so please confirm details with the source before you rely on them.
              Business listings are personal recommendations, not guarantees. Links to other websites are provided for
              convenience and logos belong to those site owners.
            </p>
            <p>
              Contact {site.contact.name} at <ContactEmail /> with any questions.
            </p>
          </div>
        </footer>
        <VisitorCounter />
      </body>
    </html>
  );
}
