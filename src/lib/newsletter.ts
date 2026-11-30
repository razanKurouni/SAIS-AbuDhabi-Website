import type { NewsPost } from "@/types/sanity";

/**
 * A newsletter whose PDF is not in yet: the News & Events page shows its card as "Coming Soon" (no link, no page of its
 * own) until a PDF is uploaded in the Studio.
 */
export function isComingSoonNewsletter(post: Pick<NewsPost, "category" | "file">) {
  return post.category === "newsletter" && !post.file?.url;
}
