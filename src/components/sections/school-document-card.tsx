import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { policyFileName } from "@/lib/policy-file-name";
import type { SanityImage, SchoolPolicyDocument } from "@/types/sanity";

type SchoolDocumentCardProps = {
  document: SchoolPolicyDocument;
  index: number;
  fallbackCover: SanityImage;
  fallbackTitle: string;
  /* The download buttons open the file in a new tab instead of downloading in place (no page uses this now). */
  openInNewTab?: boolean;
  /* School Policies and School Reports: the download buttons save the file straight away under the card's title (as on UAQ and Dubai). */
  downloadUnderTitle?: boolean;
};

const isPdf = (documentUrl: string) => documentUrl.split(/[?#]/)[0].toLowerCase().endsWith(".pdf");

function getDocumentViewerUrl(documentUrl: string, title: string, named = false) {
  const cleanUrl = documentUrl.split(/[?#]/)[0].toLowerCase();

  if (cleanUrl.endsWith(".pdf")) {
    return `/api/policy-viewer?url=${encodeURIComponent(documentUrl)}${named ? `&name=${encodeURIComponent(title)}` : ""}`;
  }

  if (/\.(doc|docx|xls|xlsx|ppt|pptx)$/.test(cleanUrl)) {
    return `/school-policies/view?url=${encodeURIComponent(documentUrl)}&title=${encodeURIComponent(title)}`;
  }

  return documentUrl;
}

/**
 * A download saved under `name` instead of the file's storage name. A PDF goes through the site's own
 * viewer route (same origin, so the browser honours the name); other files use Sanity's ?dl=.
 */
function getNamedDownload(documentUrl: string, name: string) {
  const fileName = policyFileName(name, documentUrl);
  const href = isPdf(documentUrl)
    ? `/api/policy-viewer?url=${encodeURIComponent(documentUrl)}&name=${encodeURIComponent(name)}&download=1`
    : `${documentUrl.split(/[?#]/)[0]}?dl=${encodeURIComponent(fileName)}`;

  return { href, download: fileName };
}

const trailingLanguage = /\s*\(([^()]+)\)\s*$/;

/**
 * Names for a card with two versions of one document: the card title plus each button's language,
 * e.g. "Safeguarding Policy (English)" and "Safeguarding Policy (Arabic)", so the two files differ.
 */
function versionNames(title: string, firstLabel: string, secondLabel: string) {
  const firstLanguage = firstLabel.match(trailingLanguage)?.[1]?.trim();
  const secondLanguage = secondLabel.match(trailingLanguage)?.[1]?.trim();
  const titleLanguage = title.match(trailingLanguage)?.[1]?.trim().toLowerCase();
  const base =
    titleLanguage && [firstLanguage, secondLanguage].some((language) => language?.toLowerCase() === titleLanguage)
      ? title.replace(trailingLanguage, "")
      : title;
  const first = firstLanguage ? `${base} (${firstLanguage})` : title;
  const second = secondLanguage ? `${base} (${secondLanguage})` : `${base} (2)`;

  return [first, second === first ? `${base} (2)` : second];
}

/** A document cover with its title and download link (School Policies, School Reports). */
export function SchoolDocumentCard({
  document,
  index,
  fallbackCover,
  fallbackTitle,
  openInNewTab = false,
  downloadUnderTitle = false,
}: SchoolDocumentCardProps) {
  const cover = document.coverImage || fallbackCover;
  const title = document.title || fallbackTitle;
  const downloadLabel = document.downloadLabel || "Download PDF";
  const documentUrl = document.documentUrl || null;
  /* A second version of the same document (e.g. Arabic) gets its own labelled button. */
  const secondUrl = documentUrl ? document.secondDocumentUrl || null : null;
  const secondLabel = document.secondDownloadLabel || "Download PDF";
  const [firstName, secondName] = secondUrl ? versionNames(title, downloadLabel, secondLabel) : [title, title];
  /* With downloadUnderTitle the cover's PDF tab is also named after the card, if it is saved from there. */
  const viewerUrl = documentUrl
    ? getDocumentViewerUrl(documentUrl, downloadUnderTitle ? firstName : title, downloadUnderTitle)
    : null;
  const linkProps = openInNewTab
    ? { target: "_blank", rel: "noopener noreferrer" }
    : { download: true };
  const downloadLink = (url: string, name: string) =>
    downloadUnderTitle ? getNamedDownload(url, name) : { href: url, ...linkProps };

  return (
    <Reveal
      as="article"
      className="school-policy-card academics-card-reveal"
      delay={100 + (index % 4) * 110}
      threshold={0.1}
    >
      {documentUrl ? (
        <a
          href={viewerUrl || documentUrl || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="school-policy-card__cover"
          aria-label={`Open ${title}`}
        >
          {cover.url ? (
            <Image
              src={cover.url}
              alt={cover.alt || title}
              fill
              sizes="(max-width: 767px) 72vw, 21vw"
              className="school-policy-card__image"
            />
          ) : null}
        </a>
      ) : (
        <div className="school-policy-card__cover" aria-label={title}>
          {cover.url ? (
            <Image
              src={cover.url}
              alt={cover.alt || title}
              fill
              sizes="(max-width: 767px) 72vw, 21vw"
              className="school-policy-card__image"
            />
          ) : null}
        </div>
      )}

      <h3 className="school-policy-card__title">{title}</h3>

      {documentUrl && secondUrl ? (
        <div className="school-policy-card__downloads">
          <a {...downloadLink(documentUrl, firstName)} className="school-policy-card__download">
            {downloadLabel}
          </a>
          <a {...downloadLink(secondUrl, secondName)} className="school-policy-card__download">
            {secondLabel}
          </a>
        </div>
      ) : documentUrl ? (
        <a {...downloadLink(documentUrl, firstName)} className="school-policy-card__download">
          {downloadLabel}
        </a>
      ) : (
        <span className="school-policy-card__download school-policy-card__download--disabled">
          {downloadLabel}
        </span>
      )}
    </Reveal>
  );
}
