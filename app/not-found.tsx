import Link from "next/link";
import { BandArt } from "@/components/band-art";
import { PageHeader } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" art={<BandArt scene="links" />}>That page may have moved, or the link may have a typo.</PageHeader>
      <div className="wrap section">
        <Link href="/">Go to the home page</Link>
      </div>
    </>
  );
}
