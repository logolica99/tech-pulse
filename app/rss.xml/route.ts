import { getAllPostCards } from "@/lib/posts";
import { renderRss } from "@/lib/rss";

export async function GET() {
  const posts = await getAllPostCards();
  const xml = renderRss(posts);

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
