import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { ContactEmail } from "@/components/contact";
import { Nav } from "@/components/nav";
import { SearchBar } from "@/components/search-bar";
import { site } from "@/lib/content";
import logo from "./icon.svg";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font" });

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
            <SearchBar />
            <Nav />
          </div>
        </header>
        <main id="content" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap">
            <p>
              <strong>{site.name}</strong>. Created by <Link href="/about-me">{site.contact.fullName}</Link>. An independent
              community project, not an official City of Dunwoody website.
            </p>
            <p>
              Contact {site.contact.name}: <ContactEmail />
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
