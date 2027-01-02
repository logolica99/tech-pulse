import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";

import { OgCard, ogSize } from "@/components/og-card";
import { logoDataUrl, ogFonts } from "@/lib/og-fonts";
import { getPostCard, getPostSlugs } from "@/lib/posts";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Blogs article";

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostCard(slug);
  if (!post) notFound();

  return new ImageResponse(
    <OgCard logo={await logoDataUrl()} kicker={`${post.category} · ${post.dateLabel}`} title={post.title} />,
    {
      ...size,
      fonts: await ogFonts(),
    },
  );
}
