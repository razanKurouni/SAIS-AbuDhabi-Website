import { fileProjection, newsPictureProjection } from "./projections";

export const newsPostsQuery = `*[_type == "newsPost"] | order(featured desc, publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  category,
  featured,
  publishedAt,
  excerpt,
  image ${newsPictureProjection},
  file ${fileProjection}
}`;

export const newsPostBySlugQuery = `*[_type == "newsPost" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  category,
  featured,
  publishedAt,
  excerpt,
  image ${newsPictureProjection},
  body,
  "gallery": gallery[] ${newsPictureProjection},
  file ${fileProjection},
  seo { title, description, image ${newsPictureProjection} }
}`;
