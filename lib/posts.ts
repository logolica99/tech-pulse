import "server-only";

import { cacheLife } from "next/cache";
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

import { CATEGORIES, categoryFromSlug, categorySlug, isCategory, type Category } from "@/lib/categories";
import { formatDate, tagSlug } from "@/lib/format";
import { renderMarkdown } from "@/lib/markdown";
import type { Post, PostCardData, PostImage, PostSource, PostTag, TagSummary } from "@/lib/types";

/**
 * A validated post with its Markdown body still unrendered. The body is only
 * turned into HTML by getPost(), for the one page that shows it.
 */
type ParsedPost = Omit<Post, "html"> & { body: string };

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const PUBLIC_DIR = path.join(process.cwd(), "public");
const IMAGE_PATH = /^\/images\/posts\/[a-z0-9]+(?:-[a-z0-9]+)*\.(jpg|jpeg|png|webp)$/;
const FILE_NAME = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.(md|mdx)$/;

const ALLOWED_FIELDS = new Set([
  "title",
  "date",
  "summary",
  "tags",
  "category",
  "sources",
  "draft",
  "published",
  "image",
  "imageAlt",
  "imageCredit",
]);

function fail(file: string, problems: string[]): never {
  throw new Error(
    [`Invalid post ${file}:`, ...problems.map((problem) => `- ${problem}`), "See PUBLISHING.md."].join(
      "\n",
    ),
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isoDate(value: unknown): string | null {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const year = value.getUTCFullYear();
    const month = String(value.getUTCMonth() + 1).padStart(2, "0");
    const day = String(value.getUTCDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value.trim())) {
    return value.trim();
  }

  return null;
}

function isRealDate(iso: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function readingMinutes(markdown: string): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

function parseSources(value: unknown, problems: string[]): PostSource[] {
  if (!Array.isArray(value) || value.length === 0) {
    problems.push("sources must be a non-empty list of { title, url }");
    return [];
  }

  return value.flatMap((item, index): PostSource[] => {
    const label = `sources[${index}]`;
    if (!isRecord(item)) {
      problems.push(`${label} must be an object with title and url`);
      return [];
    }

    const title = typeof item.title === "string" ? item.title.trim() : "";
    const url = typeof item.url === "string" ? item.url.trim() : "";
    if (!title) problems.push(`${label}.title must be a non-empty string`);

    let parsed: URL | null = null;
    try {
      parsed = new URL(url);
    } catch {
      parsed = null;
    }

    if (!parsed || (parsed.protocol !== "http:" && parsed.protocol !== "https:")) {
      problems.push(`${label}.url must be an absolute http(s) URL`);
    }

    if (!title || !parsed) return [];
    return [{ title, url }];
  });
}

function parseTags(value: unknown, problems: string[]): PostTag[] {
  if (!Array.isArray(value) || value.length === 0) {
    problems.push("tags must be a list of 1 to 6 short labels");
    return [];
  }

  if (value.length > 6) problems.push("tags can include at most 6 labels");

  const tags: PostTag[] = [];
  const seen = new Set<string>();

  for (const [index, item] of value.entries()) {
    if (typeof item !== "string") {
      problems.push(`tags[${index}] must be a string`);
      continue;
    }

    const name = item.trim().replace(/\s+/g, " ");
    if (name.length < 2 || name.length > 32) {
      problems.push(`tags[${index}] must be 2 to 32 characters`);
      continue;
    }

    if (!/^[\p{L}\p{N}][\p{L}\p{N} +&/-]*$/u.test(name)) {
      problems.push(`tags[${index}] may contain letters, numbers, spaces, &, /, +, and hyphens`);
      continue;
    }

    const slug = tagSlug(name);
    if (!slug) {
      problems.push(`tags[${index}] does not produce a URL slug`);
      continue;
    }

    if (seen.has(slug)) {
      problems.push(`duplicate tag "${name}"`);
      continue;
    }

    seen.add(slug);
    tags.push({ name, slug });
  }

  return tags;
}

async function parseImage(data: Record<string, unknown>, problems: string[]): Promise<PostImage | null> {
  const { image, imageAlt, imageCredit } = data;
  if (image === undefined) {
    if (imageAlt !== undefined || imageCredit !== undefined) {
      problems.push("imageAlt and imageCredit need an image");
    }
    return null;
  }

  const src = typeof image === "string" ? image.trim() : "";
  const alt = typeof imageAlt === "string" ? imageAlt.trim() : "";
  const credit = typeof imageCredit === "string" ? imageCredit.trim() : "";

  if (!IMAGE_PATH.test(src)) {
    problems.push(
      'image must be a path like "/images/posts/2026-11-19-slug.jpg" (lowercase, .jpg, .jpeg, .png or .webp)',
    );
    return null;
  }

  try {
    await fs.access(path.join(PUBLIC_DIR, src));
  } catch {
    problems.push(`image file public${src} does not exist`);
  }

  if (alt.length < 8 || alt.length > 200) problems.push("imageAlt must be 8 to 200 characters");
  if (credit.length < 2 || credit.length > 80) {
    problems.push('imageCredit must be 2 to 80 characters, e.g. "Rockstar Games"');
  }

  return { src, alt, credit };
}

async function parsePostFile(filename: string, raw: string): Promise<{ post: ParsedPost; draft: boolean }> {
  const file = `content/posts/${filename}`;
  const problems: string[] = [];
  const match = FILE_NAME.exec(filename);

  if (!match) {
    fail(file, [
      "file name must look like YYYY-MM-DD-slug.md (lowercase slug, .md or .mdx)",
    ]);
  }

  const filenameDate = match[1];
  const parsed = matter(raw);
  const data: unknown = parsed.data;

  if (!isRecord(data)) {
    fail(file, ["frontmatter must be a YAML mapping"]);
  }

  for (const key of Object.keys(data)) {
    if (!ALLOWED_FIELDS.has(key)) {
      problems.push(
        `unknown frontmatter field "${key}". Allowed: title, date, summary, tags, category, sources, draft, published, image, imageAlt, imageCredit`,
      );
    }
  }

  const title = typeof data.title === "string" ? data.title.trim() : "";
  if (title.length < 8 || title.length > 120) {
    problems.push("title must be a string of 8 to 120 characters");
  }

  const date = isoDate(data.date);
  if (!date || !isRealDate(date)) {
    problems.push('date must be a real calendar date in YYYY-MM-DD form (quote it: "2026-11-16")');
  } else if (date !== filenameDate) {
    problems.push(`date ${date} must match the file name date ${filenameDate}`);
  }

  const summary = typeof data.summary === "string" ? data.summary.trim() : "";
  if (summary.length < 40 || summary.length > 320) {
    problems.push("summary must be a single string of 40 to 320 characters");
  }
  if (summary.includes("\n")) problems.push("summary must be a single line");

  const category = typeof data.category === "string" ? data.category.trim() : "";
  if (!isCategory(category)) {
    problems.push(`category must be exactly one of: ${CATEGORIES.join(", ")}`);
  }

  const tags = parseTags(data.tags, problems);
  const sources = parseSources(data.sources, problems);
  const image = await parseImage(data, problems);

  let published = `${date ?? filenameDate}T00:00:00Z`;
  if (data.published !== undefined) {
    const value = data.published instanceof Date ? data.published.toISOString() : data.published;
    if (typeof value !== "string" || Number.isNaN(Date.parse(value))) {
      problems.push('published must be an ISO date-time, e.g. "2026-11-17T13:05:00-08:00"');
    } else {
      published = new Date(value).toISOString();
    }
  }

  let draft = false;
  if (data.draft !== undefined) {
    if (typeof data.draft !== "boolean") problems.push("draft must be true or false");
    else draft = data.draft;
  }

  const body = parsed.content.trim();
  if (body.length < 80) problems.push("body must be Markdown of at least 80 characters");
  if (/^\s*import\s/m.test(body) || /^\s*export\s/m.test(body)) {
    problems.push("body must be Markdown. Do not import or export JavaScript");
  }

  if (problems.length > 0 || !date || !isCategory(category)) {
    fail(file, problems.length > 0 ? problems : ["frontmatter could not be read"]);
  }

  const slug = filename.replace(/\.(md|mdx)$/, "");

  return {
    draft,
    post: {
      slug,
      title,
      date,
      published,
      dateLabel: formatDate(date),
      summary,
      category: category as Category,
      tags,
      readingMinutes: readingMinutes(body),
      body,
      sources,
      image,
    },
  };
}

async function readPublishedPosts(): Promise<ParsedPost[]> {
  let entries;
  try {
    entries = await fs.readdir(POSTS_DIR, { withFileTypes: true });
  } catch {
    throw new Error("Missing content/posts. Add a Markdown file there. See PUBLISHING.md.");
  }

  const files = entries.filter((entry) => !entry.name.startsWith("."));
  const directories = files.filter((entry) => !entry.isFile());
  if (directories.length > 0) {
    throw new Error(
      `content/posts must contain only post files. Found a directory: ${directories[0]?.name}`,
    );
  }

  const posts: ParsedPost[] = [];
  for (const entry of files) {
    const raw = await fs.readFile(path.join(POSTS_DIR, entry.name), "utf8");
    const { post, draft } = await parsePostFile(entry.name, raw);
    if (!draft) posts.push(post);
  }

  if (posts.length === 0) {
    throw new Error("At least one published post is required. See PUBLISHING.md.");
  }

  const slugs = new Set<string>();
  for (const post of posts) {
    if (slugs.has(post.slug)) {
      throw new Error(`Duplicate post slug "${post.slug}". File names must be unique.`);
    }
    slugs.add(post.slug);
  }

  posts.sort((a, b) => {
    if (a.published !== b.published) return a.published < b.published ? 1 : -1;
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return a.slug < b.slug ? 1 : -1;
  });

  return posts;
}

// Every "use cache" result below is serialized into the resume data cache of
// each page that awaits it, and the build sends that cache back from the
// static generation workers for every page. Keep these results small and
// specific to the page: never return the whole post list with bodies, or
// every one of the ~2,400 prerendered pages carries every post's full text
// (this is what ran Vercel builds out of memory / past V8's string limit).
// The full parsed list lives in a plain per-process memo instead.
let parsedPosts: Promise<ParsedPost[]> | undefined;

function loadPosts(): Promise<ParsedPost[]> {
  // In dev, re-read so new or edited posts show up without a restart.
  if (process.env.NODE_ENV !== "production") return readPublishedPosts();
  parsedPosts ??= readPublishedPosts();
  return parsedPosts;
}

export function toCard(post: PostCardData): PostCardData {
  return {
    slug: post.slug,
    title: post.title,
    date: post.date,
    published: post.published,
    dateLabel: post.dateLabel,
    summary: post.summary,
    category: post.category,
    tags: post.tags,
    readingMinutes: post.readingMinutes,
  };
}

/** Card data (no bodies) for every published post, newest first. */
export async function getAllPostCards(): Promise<PostCardData[]> {
  "use cache";
  cacheLife("max");
  return (await loadPosts()).map(toCard);
}

/** Card data for the newest `limit` published posts. */
export async function getRecentPostCards(limit: number): Promise<PostCardData[]> {
  "use cache";
  cacheLife("max");
  return (await loadPosts()).slice(0, limit).map(toCard);
}

/** Card data for one post, without rendering Markdown. */
export async function getPostCard(slug: string): Promise<PostCardData | null> {
  "use cache";
  cacheLife("max");
  const post = (await loadPosts()).find((item) => item.slug === slug);
  return post ? toCard(post) : null;
}

export async function getPostSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("max");
  return (await loadPosts()).map((post) => post.slug);
}

/** "2026" or "2025–2026": the years the archive spans, for the footer. */
export async function getArchiveYears(): Promise<string> {
  "use cache";
  cacheLife("max");
  const posts = await loadPosts();
  const latest = posts[0]?.date.slice(0, 4) ?? "2026";
  const earliest = posts[posts.length - 1]?.date.slice(0, 4) ?? latest;
  return latest === earliest ? latest : `${earliest}–${latest}`;
}

export async function getPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("max");
  const post = (await loadPosts()).find((item) => item.slug === slug);
  if (!post) return null;

  const { body, ...rest } = post;
  return { ...rest, html: await renderMarkdown(body) };
}

export async function getAllTags(): Promise<TagSummary[]> {
  "use cache";
  cacheLife("max");
  const posts = await loadPosts();
  const map = new Map<string, TagSummary>();

  for (const post of posts) {
    for (const tag of post.tags) {
      const existing = map.get(tag.slug);
      if (!existing) {
        map.set(tag.slug, {
          slug: tag.slug,
          name: tag.name,
          count: 1,
          latestDate: post.date,
        });
      } else {
        existing.count += 1;
      }
    }
  }

  const latest = posts[0]?.date ?? "";
  for (const category of CATEGORIES) {
    const slug = categorySlug(category);
    if (!map.has(slug)) {
      map.set(slug, {
        slug,
        name: category,
        count: 0,
        latestDate: latest,
      });
    }
  }

  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export async function getPostsByTag(
  slug: string,
): Promise<{ tag: TagSummary; posts: PostCardData[] } | null> {
  "use cache";
  cacheLife("max");
  const posts = await loadPosts();
  const category = categoryFromSlug(slug);
  const matched = posts.filter(
    (post) =>
      post.tags.some((tag) => tag.slug === slug) || (category !== null && post.category === category),
  );
  if (matched.length === 0) {
    if (!category) return null;
    return {
      tag: {
        slug,
        name: category,
        count: 0,
        latestDate: posts[0]?.date ?? "",
      },
      posts: [],
    };
  }

  const name = category ?? matched[0]?.tags.find((tag) => tag.slug === slug)?.name ?? slug;
  return {
    tag: {
      slug,
      name,
      count: matched.length,
      latestDate: matched[0]?.date ?? name,
    },
    posts: matched.map(toCard),
  };
}
