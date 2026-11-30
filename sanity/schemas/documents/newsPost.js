export const newsPost = {
  name: "newsPost",
  title: "News Post",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string", validation: (Rule) => Rule.required() },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "News & Event", value: "news" },
          { title: "Newsletter", value: "newsletter" },
        ],
        layout: "radio",
      },
      initialValue: "news",
    },
    { name: "featured", title: "Featured Post", type: "boolean", initialValue: false },
    { name: "publishedAt", title: "Published Date", type: "datetime" },
    { name: "excerpt", title: "Card Summary", type: "text", rows: 4 },
    {
      // A plain image with the same alt field as the shared "picture" type: Sanity cannot switch the crop tool on
      // for a field of a named image type that has it off, so this field is defined in place.
      name: "image",
      title: "Featured Image",
      type: "image",
      description:
        "Open the crop tool and drag the circle onto the part of the photo that must always show (for example a face). The site keeps that point in view wherever it crops the photo; the crop frame itself is not used.",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          title: "Alt text",
          type: "string",
          description: "Describe the image for accessibility and SEO.",
        },
      ],
    },
    { name: "body", title: "Full Article", type: "blockContent" },
    {
      // Extra photos for posts that come with more than one (for example a match with two team photos).
      name: "gallery",
      title: "More Photos",
      type: "array",
      description:
        "Optional. Extra photos shown under the article text, one after another, in the same frame as the Featured Image. Use the crop tool's circle to mark the part that must always show.",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "alt",
              title: "Alt text",
              type: "string",
              description: "Describe the image for accessibility and SEO.",
            },
          ],
        },
      ],
    },
    {
      // As on Dubai: the newsletter's PDF, opened from the "Read the Newsletter" button on its page.
      name: "file",
      title: "PDF",
      type: "file",
      options: { accept: "application/pdf" },
      description:
        "The newsletter's PDF. A Newsletter without a PDF shows on the News & Events page as \"Coming Soon\" (its cover and title, with a Coming Soon label instead of the button, and no page of its own). Upload the PDF and the card links to the newsletter's page, where a \"Read the Newsletter\" button opens it.",
    },
    { name: "seo", title: "SEO", type: "seo" },
  ],
  orderings: [
    {
      title: "Published Date, New",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "image", pdf: "file.asset" },
    // A newsletter without its PDF is listed as "newsletter · Coming Soon", as the site shows it.
    prepare: ({ title, subtitle, media, pdf }) => ({
      title,
      subtitle: subtitle === "newsletter" && !pdf ? "newsletter · Coming Soon" : subtitle,
      media,
    }),
  },
};
