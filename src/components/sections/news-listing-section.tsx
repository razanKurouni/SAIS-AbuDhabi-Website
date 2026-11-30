"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionReveal } from "@/components/ui/section-reveal";
import { focalPointStyle } from "@/lib/focal-point";
import { isComingSoonNewsletter } from "@/lib/newsletter";
import type { NewsPost } from "@/types/sanity";

type NewsListingSectionProps = {
  newsPosts: NewsPost[];
  newsletterPosts: NewsPost[];
  newsHeading?: string;
  newslettersHeading?: string;
  buttonLabel?: string;
};

function NewsButton({ post, label }: { post: NewsPost; label: string }) {
  return (
    <Link className="news-listing-card__button" href={`/news-events/${post.slug}`}>
      <span>{label}</span>
      <span className="news-listing-card__arrow" aria-hidden="true">
        <ArrowRight size={16} strokeWidth={3} />
      </span>
    </Link>
  );
}

function NewsCardImage({ post }: { post: NewsPost }) {
  return post.image?.url ? (
    <Image
      src={post.image.url}
      alt={post.image.alt || post.title || "News image"}
      fill
      sizes="(max-width: 767px) 100vw, (max-width: 900px) 47vw, 33vw"
      className="news-listing-card__image"
      style={focalPointStyle(post.image)}
    />
  ) : null;
}

/** The "Coming Soon" label in the See More button's pill (greyed, not a link), for a newsletter whose PDF is not in yet. */
function ComingSoonButton() {
  return (
    <span className="news-listing-card__button news-listing-card__button--coming-soon" role="link" aria-disabled="true">
      <span>Coming Soon</span>
      <span className="news-listing-card__arrow" aria-hidden="true">
        <ArrowRight size={16} strokeWidth={3} />
      </span>
    </span>
  );
}

/**
 * A newsletter whose PDF is not in yet: its cover and title, and a "Coming Soon" label in the See More button's pill
 * (greyed, not a link). Nothing on the card links, as the newsletter has no page yet.
 */
function ComingSoonCard({ post }: { post: NewsPost }) {
  return (
    <article className="news-listing-card news-listing-card--coming-soon">
      <div className="news-listing-card__media">
        <NewsCardImage post={post} />
      </div>
      <div className="news-listing-card__body">
        <h3>{post.title}</h3>
        {post.excerpt ? <p>{post.excerpt}</p> : null}
        <ComingSoonButton />
      </div>
    </article>
  );
}

/**
 * The section's first post in the original News & Events design: a blue panel with the photo on the left and the teal
 * title, white summary and See More on the right (the photo above the text on phones). A newsletter whose PDF is not
 * in yet gets the "Coming Soon" pill and links nowhere, as its card would.
 */
function FeaturedPost({ post, buttonLabel }: { post: NewsPost; buttonLabel: string }) {
  const comingSoon = isComingSoonNewsletter(post);
  const href = `/news-events/${post.slug}`;
  const image = post.image?.url ? (
    <Image
      src={post.image.url}
      alt={post.image.alt || post.title || "Featured news"}
      fill
      sizes="(max-width: 767px) 100vw, 42vw"
      className="news-listing-featured__image"
      style={focalPointStyle(post.image)}
    />
  ) : null;

  return (
    <article className={comingSoon ? "news-listing-featured news-listing-featured--coming-soon" : "news-listing-featured"}>
      {comingSoon ? (
        <div className="news-listing-featured__media">{image}</div>
      ) : (
        <Link className="news-listing-featured__media" href={href} tabIndex={-1}>{image}</Link>
      )}
      <div className="news-listing-featured__body">
        <h3>{comingSoon ? post.title : <Link href={href}>{post.title}</Link>}</h3>
        {post.excerpt ? <p>{post.excerpt}</p> : null}
        {comingSoon ? <ComingSoonButton /> : <NewsButton post={post} label={buttonLabel} />}
      </div>
    </article>
  );
}

function NewsCard({ post, buttonLabel }: { post: NewsPost; buttonLabel: string }) {
  if (isComingSoonNewsletter(post)) return <ComingSoonCard post={post} />;

  return (
    <article className="news-listing-card">
      <Link className="news-listing-card__media" href={`/news-events/${post.slug}`} tabIndex={-1}>
        <NewsCardImage post={post} />
      </Link>
      <div className="news-listing-card__body">
        <h3><Link href={`/news-events/${post.slug}`}>{post.title}</Link></h3>
        {post.excerpt ? <p>{post.excerpt}</p> : null}
        <NewsButton post={post} label={buttonLabel} />
      </div>
    </article>
  );
}

/** Every post as a card in the grid (three across on desktop, two on tablet, one on phones); no slider. */
function NewsCardsCollection({ posts, buttonLabel }: { posts: NewsPost[]; buttonLabel: string }) {
  return (
    <div className="news-listing__grid">
      {posts.map((post) => <NewsCard key={post._id || post.slug} post={post} buttonLabel={buttonLabel} />)}
    </div>
  );
}

export function NewsListingSection({
  newsPosts,
  newsletterPosts,
  newsHeading = "Latest News & Events",
  newslettersHeading = "Newsletters",
  buttonLabel = "See More",
}: NewsListingSectionProps) {
  const orderedNews = [...newsPosts.filter((post) => post.featured), ...newsPosts.filter((post) => !post.featured)];
  // Newsletters with a PDF first and the "Coming Soon" ones last, each group in the Studio's order. The featured panel
  // takes the newsletter ticked "Featured Post" in the Studio (if it has its PDF), otherwise the first one.
  const orderedNewsletters = [
    ...newsletterPosts.filter((post) => !isComingSoonNewsletter(post)),
    ...newsletterPosts.filter((post) => isComingSoonNewsletter(post)),
  ];
  const featuredNewsletter =
    orderedNewsletters.find((post) => post.featured && !isComingSoonNewsletter(post)) || orderedNewsletters[0];
  const otherNewsletters = orderedNewsletters.filter((post) => post !== featuredNewsletter);

  return (
    <div className="news-listing">
      {newsPosts.length ? (
        <section className="news-listing__section news-listing__section--newsletters" aria-labelledby="news-listing-heading">
          <SectionReveal className="news-listing__inner">
            <h2 id="news-listing-heading" className="news-listing__heading">{newsHeading}</h2>
            <NewsCardsCollection posts={orderedNews} buttonLabel={buttonLabel} />
          </SectionReveal>
        </section>
      ) : null}

      {/* Newsletters on white in the original News & Events design: the first one in the featured panel, the rest in
          the card grid below it. */}
      {featuredNewsletter ? (
        <section className="news-listing__section" aria-labelledby="newsletter-listing-heading">
          <SectionReveal className="news-listing__inner">
            <h2 id="newsletter-listing-heading" className="news-listing__heading">{newslettersHeading}</h2>
            <FeaturedPost post={featuredNewsletter} buttonLabel={buttonLabel} />
            {otherNewsletters.length ? <NewsCardsCollection posts={otherNewsletters} buttonLabel={buttonLabel} /> : null}
          </SectionReveal>
        </section>
      ) : null}
    </div>
  );
}
