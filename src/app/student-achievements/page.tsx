import type { Metadata } from "next";
import { SitePageShell } from "@/components/layout/site-page-shell";
import { ApproachSectionBase } from "@/components/sections/approach-section";
import { EditorialSplitSection } from "@/components/sections/editorial-split-section";
import { InnerPageNav } from "@/components/sections/inner-page-nav";
import { PageHero } from "@/components/sections/page-hero";
import { TourIntroSection } from "@/components/sections/tour-intro-section";
import { TourSection } from "@/components/sections/tour-section";
import { focalPointStyle } from "@/lib/focal-point";
import { getHomepage, getStudentAchievementsPage } from "@/lib/sanity";
import { resolveStudentSectionNavItems, studentSectionNavItems } from "@/lib/student-section-navigation";
import type { InnerPageNavItem } from "@/components/sections/inner-page-nav";
import type { ImageTextSection, InnerNavigation, PortableTextBlock, StudentAchievement } from "@/types/sanity";

/*
 * Student Achievements (required by ADEK). The layout is the Sharjah Achievements page: hero, the Student Life
 * inner nav, the "Honoring Excellence" intro, then each achievement in turn as the blue highlights band (photo
 * left) and the grey community section (photo right), and the shared tour sections. The achievements are
 * summaries of the student achievements published in News & Events, each linking to its post.
 *
 * Under the intro text sits a Read More button that opens the school's full, updated achievements PDF in a new tab.
 * The PDF is uploaded on the intro section in the Studio; the button shows only while one is uploaded.
 *
 * The fallbacks below hold the same content as the Studio, so the page reads the same if Sanity is unreachable.
 */

const SANITY_IMAGES = "https://cdn.sanity.io/images/zpdqig01/abudhabi";

const fallbackMetadata: Metadata = {
  title: "Student Achievements | SAIS - Abu Dhabi",
  description:
    "SAIS - Abu Dhabi student achievements: the U17 Football Team's 8-0 victory in the ADEK Cup, 1st place in dressage and a first at the ADEK Archery Competition.",
};

const fallbackHero = {
  title: "Student Achievements",
  image: {
    url: `${SANITY_IMAGES}/5625d61598b510c5328e1cb3bd094e1c10f3fac0-768x576.jpg`,
    alt: "SAIS - Abu Dhabi U17 Football Team players celebrating the 8-0 win on the pitch",
  },
  topLineColor: "#216B97",
  panelColor: "#707070",
  waveColor: "#d97252",
  textColor: "#ffffff",
  imagePosition: "center",
  imageWidth: "58%",
};

const fallbackInnerNavigationItems: InnerPageNavItem[] = studentSectionNavItems;

const fallbackInnerNavigation: InnerNavigation = {
  items: fallbackInnerNavigationItems,
  activeHref: "/student-achievements",
  activeColor: "#216B97",
  inactiveColor: "#d97252",
  textColor: "#ffffff",
  dividerColor: "#ffffff",
  topLineColor: "#ffffff",
  ariaLabel: "Student life sections",
};

function paragraph(_key: string, text: string): PortableTextBlock {
  return {
    _key,
    _type: "block",
    style: "normal",
    markDefs: [],
    children: [{ _key: `${_key}-span`, _type: "span", text, marks: [] }],
  };
}

const fallbackExcellenceIntro: ImageTextSection = {
  heading: {
    title: "Honoring Excellence in\nEvery Journey",
    description: [
      paragraph(
        "achievements-intro-1",
        "Excellence is more than a goal; it is a continuous journey reflected in the accomplishments of our students. At SAIS - Abu Dhabi, we take pride in nurturing learners who strive for excellence in academics, sports, leadership, creativity, and innovation."
      ),
      paragraph(
        "achievements-intro-2",
        "Throughout the academic year, our students represent the school with pride in a range of competitions. Here are some of their recent achievements."
      ),
    ],
  },
  image: {
    url: `${SANITY_IMAGES}/9ff071badce98742e2ff683d002fd2f36f037eb6-2226x1124.jpg`,
    alt: "SAIS - Abu Dhabi students playing basketball on the school court",
  },
  imagePosition: "right",
  backgroundColor: "#ffffff",
  titleColor: "#216B97",
  textColor: "#666B70",
};

/* The same three achievements as the Studio, each with its news post's photo and the point the post marked. */
const fallbackAchievements: StudentAchievement[] = [
  {
    _key: "u17-football-adek-cup",
    title: "A Big Win for SAIS Abu Dhabi",
    date: "25 November 2026",
    summary:
      "Our U17 Football Team delivered an outstanding performance, securing an impressive 8-0 victory against Creative British School in the ADEK Cup - Schools and Universities Championship 2026.",
    image: {
      url: `${SANITY_IMAGES}/a27ce5c476551120b45834733496e8af4028bf4f-768x576.jpg`,
      alt: "SAIS - Abu Dhabi U17 Football Team on the pitch at the ADEK Cup",
    },
    cta: { label: "Read More", href: "/news-events/a-big-win-for-sais-abu-dhabi" },
  },
  {
    _key: "roudha-altamimi-dressage",
    title: "Celebrating the Achievement for Roudha Al Tamimi",
    date: "15 November 2026",
    summary:
      "A big congratulations to Roudha Fahad Altamimi on securing 1st Place in the Dressage Competition at Al Mandara!",
    image: {
      url: `${SANITY_IMAGES}/c974672fbdf4be4c84fb674469ff19730e885722-960x1280.jpg`,
      alt: "SAIS - Abu Dhabi student Roudha Altamimi with her horse and 1st place rosette at Al Mandara",
      hotspot: { x: 0.42, y: 0.1 },
    },
    cta: { label: "Read More", href: "/news-events/roudha-al-tamimi-dressage-achievement" },
  },
  {
    _key: "reem-khaled-adek-archery",
    title: "A New Milestone for SAIS",
    date: "15 November 2026",
    summary:
      "Congratulations to Reem Khaled on being the first female student from SAIS to take part in the ADEK Archery Competition! We are excited to see her passion for archery grow as she takes the next step by joining the Abu Dhabi Archery Club and working towards competing at national level.",
    image: {
      url: `${SANITY_IMAGES}/04b2eb865419b1e781b5cb80e08b24d68ead3404-960x1280.jpg`,
      alt: "SAIS - Abu Dhabi student Reem Khaled at the ADEK Archery Competition",
      hotspot: { x: 0.57, y: 0.55 },
    },
    cta: { label: "Read More", href: "/news-events/a-new-milestone-for-sais" },
  },
];

/* The grey community section of the Sharjah page, used for every second achievement, with the intro's title color. */
const communitySectionDesign = {
  imagePosition: "right",
  backgroundColor: "#F2F2F2",
  titleColor: "#216B97",
  textColor: "#666B70",
};

/* The date, then the summary, as the section's paragraphs. */
function achievementText(achievement: StudentAchievement, key: string): PortableTextBlock[] {
  return [
    achievement.date ? paragraph(`${key}-date`, achievement.date) : null,
    achievement.summary ? paragraph(`${key}-summary`, achievement.summary) : null,
  ].filter((block): block is PortableTextBlock => Boolean(block));
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await getStudentAchievementsPage();

  return {
    title: page?.seo?.title || fallbackMetadata.title,
    description: page?.seo?.description || fallbackMetadata.description,
  };
}

/* Content edits in the Studio should show without a rebuild, like the other Student Life pages. */
export const dynamic = "force-dynamic";

export default async function StudentAchievementsPage() {
  const [data, page] = await Promise.all([getHomepage(), getStudentAchievementsPage()]);
  const hero = page?.hero;
  const heroTitle = hero?.heading?.title || fallbackHero.title;
  const heroImage = hero?.image || fallbackHero.image;
  const innerNavigation = page?.innerNavigation || fallbackInnerNavigation;
  const navItems = resolveStudentSectionNavItems(innerNavigation.items);
  const intro = page?.excellenceIntro;
  /* A page without its achievements section shows none; the fallback list is only for an unreachable Studio. */
  const achievements = page ? page.achievements || [] : fallbackAchievements;

  return (
    <SitePageShell
      data={data}
      mainClassName="site-page__main student-achievements-page__main"
      pageClassName="student-achievements-page"
    >
      <PageHero
        className="student-achievements-hero"
        title={heroTitle}
        image={heroImage}
        titleId="student-achievements-hero-title"
        priority
        topLineColor={hero?.topLineColor || fallbackHero.topLineColor}
        panelColor={hero?.panelColor || fallbackHero.panelColor}
        waveColor={hero?.waveColor || fallbackHero.waveColor}
        textColor={hero?.textColor || fallbackHero.textColor}
        imagePosition={hero?.imagePosition || fallbackHero.imagePosition}
        imageWidth={hero?.imageWidth || fallbackHero.imageWidth}
      />

      <InnerPageNav
        className="student-community-inner-nav"
        items={navItems}
        activeHref={fallbackInnerNavigation.activeHref}
        activeColor={innerNavigation.activeColor || fallbackInnerNavigation.activeColor}
        inactiveColor={innerNavigation.inactiveColor || fallbackInnerNavigation.inactiveColor}
        textColor={innerNavigation.textColor || fallbackInnerNavigation.textColor}
        dividerColor={innerNavigation.dividerColor || fallbackInnerNavigation.dividerColor}
        topLineColor={innerNavigation.topLineColor || fallbackInnerNavigation.topLineColor}
        ariaLabel={innerNavigation.ariaLabel || fallbackInnerNavigation.ariaLabel}
      />

      <EditorialSplitSection
        id="achievements-intro"
        title={fallbackExcellenceIntro.heading.title}
        section={{
          ...intro,
          heading: intro?.heading ?? fallbackExcellenceIntro.heading,
          image: intro ? intro.image : fallbackExcellenceIntro.image,
          imagePosition: intro?.imagePosition || fallbackExcellenceIntro.imagePosition,
          backgroundColor: intro?.backgroundColor || fallbackExcellenceIntro.backgroundColor,
          titleColor: intro?.titleColor || fallbackExcellenceIntro.titleColor,
          textColor: intro?.textColor || fallbackExcellenceIntro.textColor,
        }}
        fallbackImage={{}}
        fallbackParagraphs={[]}
        className="editorial-split-listed achievements-intro"
        imageSizes="(max-width: 767px) calc(100vw - 32px), 42vw"
        showTitle
        showCtas
        preserveRichText
      />

      {achievements.map((achievement, index) => {
        const key = achievement._key || `achievement-${index + 1}`;
        const id = `achievement-${key}`;
        const text = achievementText(achievement, key);
        const cta = achievement.cta;

        return index % 2 === 0 ? (
          <ApproachSectionBase
            key={key}
            id={id}
            titleId={`${id}-title`}
            className="approach-section--home achievements-highlights"
            title={achievement.title}
            visibleTitle={Boolean(achievement.title)}
            showTitle={Boolean(achievement.title)}
            content={text}
            image={achievement.image}
            imageStyle={focalPointStyle(achievement.image)}
            imageSizes="(max-width: 767px) 100vw, 60vw"
            cta={cta}
          />
        ) : (
          <EditorialSplitSection
            key={key}
            id={id}
            title={achievement.title}
            section={{
              heading: { title: achievement.title, description: text },
              image: achievement.image,
              ctas: cta ? [cta] : undefined,
              ...communitySectionDesign,
            }}
            fallbackImage={{}}
            fallbackParagraphs={[]}
            className="editorial-split-listed achievements-community"
            imageSizes="(max-width: 767px) calc(100vw - 32px), 42vw"
            imageStyle={focalPointStyle(achievement.image)}
            showTitle
            showCtas
            preserveRichText
          />
        );
      })}

      <TourIntroSection section={data?.tour} />
      <TourSection section={data?.tour} />
    </SitePageShell>
  );
}
