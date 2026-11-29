/**
 * GTA 6 homepage rule.
 *
 * The shiny top-nav link stays visible. GTA 6 posts stay off the homepage;
 * category, tag, post, and RSS pages still include them.
 */

export function isGta6Post(post: {
  category: string;
  tags: { name: string; slug: string }[];
}): boolean {
  if (post.category === "GTA 6") return true;
  return post.tags.some((tag) => tag.slug === "gta-6" || tag.name === "GTA 6");
}
