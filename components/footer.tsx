import Link from "next/link";

import { Sheet } from "@/components/sheet";
import { getArchiveYears } from "@/lib/posts";
import { siteConfig } from "@/site.config";

export async function Footer() {
  const years = await getArchiveYears();

  return (
    <footer className="mt-16 border-t border-line">
      <Sheet className="flex flex-col gap-2 py-6 text-sm text-muted sm:flex-row sm:items-baseline sm:justify-between">
        <p>
          © {years}{" "}
          <a href="https://jubaerjami.com" className="underline underline-offset-4">
            {siteConfig.owner.name}
          </a>
        </p>
        <nav aria-label="Footer" className="flex gap-4">
          <Link href="/about" className="underline underline-offset-4">
            About
          </Link>
          <a href="/rss.xml" className="underline underline-offset-4">
            RSS
          </a>
          <a href="/sitemap.xml" className="underline underline-offset-4">
            Sitemap
          </a>
        </nav>
      </Sheet>
    </footer>
  );
}
