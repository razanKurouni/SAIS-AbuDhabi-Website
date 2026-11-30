/**
 * Shared description of every website page and the content "slots" it renders.
 *
 * The same spec drives:
 *  - the Sanity Studio (page list, section labels),
 *  - the migration script (which old field becomes which section),
 *  - the frontend adapters (which section feeds which component),
 *  - the site search index.
 *
 * Keep this file free of imports so it can also be loaded by Node scripts.
 */

export type SlotKind =
  | "imageText" // heading + image (+ mobile image, badge, body, buttons)
  | "text" // heading + rich text
  | "heading" // a bare section heading
  | "image" // a single image
  | "cards" // heading + repeatable cards
  | "entries" // heading + image + small list entries (contact rows, metrics, icon links)
  | "cta" // call-to-action band: text + buttons (+ optional file download)
  | "media" // video: poster image + file or external link
  | "form" // enquiry form settings
  | "news" // news headings / labels
  | "gallery"; // image gallery + social links

export type SlotSpec = {
  /** Stable id stored on the section (`slot`) and used as its `_key`. */
  slot: string;
  kind: SlotKind;
  /** Human title shown in the Studio. */
  label: string;
  /** Old field path in the Sharjah document (dot path). Defaults to `slot`. */
  path?: string;
  /** Old array field holding the cards/entries when it is not `cards`/`items`. */
  items?: string;
  /** Old plain-string field whose value becomes the section heading title (migration only). */
  titleFrom?: string;
  /** Old plain-string field whose value becomes the section heading eyebrow (migration only). */
  eyebrowFrom?: string;
};

export type PageSpec = {
  id: string;
  route: string;
  title: string;
  group: string;
  slots: SlotSpec[];
};

const it = (slot: string, label: string, extra: Partial<SlotSpec> = {}): SlotSpec => ({
  slot,
  kind: "imageText",
  label,
  ...extra,
});
const txt = (slot: string, label: string, extra: Partial<SlotSpec> = {}): SlotSpec => ({
  slot,
  kind: "text",
  label,
  ...extra,
});
const cards = (slot: string, label: string, extra: Partial<SlotSpec> = {}): SlotSpec => ({
  slot,
  kind: "cards",
  label,
  ...extra,
});
const entries = (slot: string, label: string, extra: Partial<SlotSpec> = {}): SlotSpec => ({
  slot,
  kind: "entries",
  label,
  ...extra,
});

export const PAGE_SPECS: PageSpec[] = [
  {
    id: "homepage-main",
    route: "/",
    title: "Homepage",
    group: "Homepage",
    slots: [
      it("intro", "Intro"),
      it("growthSection", "Growth & Curriculum"),
      it("growthFeature", "Growth – Feature"),
      { slot: "heroContactBand", kind: "cta", label: "Contact Band" },
      cards("values", "Core Values", { items: "slides" }),
      it("whySection", "Why SAIS"),
      it("whyFeature", "Why SAIS – Feature"),
      entries("facts", "Facts & Figures"),
      cards("quickLinks", "Quick Links"),
      cards("learningPhases", "Learning Phases"),
      cards("tour", "Book a Tour / Apply"),
      { slot: "news", kind: "news", label: "Latest News" },
      { slot: "instagram", kind: "gallery", label: "Social Feed" },
      { slot: "ctaBand", kind: "cta", label: "CTA Band" },
    ],
  },
  {
    id: "about-page",
    route: "/about-us",
    title: "About SAIS",
    group: "About SAIS",
    slots: [
      it("intro", "Introduction"),
      it("governance", "Governance"),
      it("inspection", "Inspection"),
      it("ourStory", "Our Story"),
      it("ourStoryFeature", "Our Story – Feature"),
      it("principalMessage", "Principal's Message"),
      cards("boardGovernors", "Board of Governors", { items: "members" }),
      cards("statement", "Mission & Vision"),
      cards("accreditations", "Accreditations", { items: "logos" }),
      cards("benefits", "Accreditation Benefits"),
      cards("accreditations", "Accreditations", { items: "logos" }),
      it("adekSection", "ADEK"),
      cards("branches", "Our Branches"),
    ],
  },
  {
    id: "our-team-page",
    route: "/about-us/our-team",
    title: "Our Team",
    group: "About SAIS",
    slots: [cards("leadershipSection", "Leadership Team", { items: "members", eyebrowFrom: "groupTitle" })],
  },
  {
    id: "academics-page",
    route: "/academics",
    title: "Academics",
    group: "Academics",
    slots: [
      entries("curriculumSection", "Curriculum"),
      cards("teachingCommitmentsSection", "Key Features"),
      it("arabicPolicySection", "Arabic Language Policy"),
      cards("learningSliderSection", "Learning Slider", { items: "slides" }),
      it("steamSection", "STEAM"),
      it("inclusionSection", "Inclusion and Support"),
      it("inclusionFeatureSection", "Inclusion and Support – Services"),
      cards("supportProgramsSection", "Support Programs"),
      cards("assessmentProtocolSection", "Assessment Protocol"),
      { slot: "calendarDownload", kind: "cta", label: "Calendar Download" },
      txt("arabicSection", "Arabic Subjects"),
    ],
  },
  {
    id: "academics-kindergarten-page",
    route: "/academics/kindergarten",
    title: "Kindergarten",
    group: "Academics",
    slots: [
      it("excellenceSection", "Intro Panel"),
      it("curriculumSection", "Curriculum"),
      cards("drdpSection", "DRDP Assessment"),
      it("dayInLifeSection", "A Day in the Life"),
      txt("arabicSection", "Arabic Subjects"),
    ],
  },
  {
    id: "academics-elementary-page",
    route: "/academics/elementary",
    title: "Elementary",
    group: "Academics",
    slots: [
      it("curriculumSection", "The Curriculum"),
      it("assessmentSection", "Assessment"),
      it("assessmentDetailSection", "Assessment – Details"),
      it("dayInLifeSection", "A Day in the Life"),
      txt("arabicSection", "Arabic Subjects"),
    ],
  },
  {
    id: "academics-middle-school-page",
    route: "/academics/middle-school",
    title: "Middle School",
    group: "Academics",
    slots: [
      it("overviewSection", "Overview"),
      it("curriculumSection", "The Curriculum"),
      it("assessmentSection", "Assessment"),
      it("assessmentDetailSection", "Assessment – Details"),
      cards("supportProgramsSection", "Inclusion & Support Programs"),
      it("dayInLifeSection", "A Day in the Life"),
      txt("arabicSection", "Arabic Subjects"),
      { slot: "learningPhasesElementaryImage", kind: "image", label: "Learning Phases – Elementary Image" },
    ],
  },
  {
    id: "academics-high-school-page",
    route: "/academics/high-school",
    title: "High School",
    group: "Academics",
    slots: [
      it("overviewSection", "Overview"),
      it("curriculumSection", "The Curriculum"),
      it("counsellingSection", "Career and Guidance Counseling"),
      { slot: "careerGuidanceIntroSection", kind: "heading", label: "Career Guidance – Intro" },
      cards("careerGuidanceSliderSection", "Career Guidance – Slider", { items: "slides" }),
      it("careerGuidanceSection", "Career Guidance"),
      it("pathwaysSection", "High School Pathways"),
      cards("pathwaysSliderSection", "Pathways Slider", { items: "slides" }),
      it("apDiplomaSection", "What is AP?"),
      cards("apBenefitsSection", "Benefits of AP Courses"),
      it("dayInLifeSection", "A Day in the Life"),
      txt("arabicSection", "Arabic Subjects"),
    ],
  },
  {
    id: "admissions-page",
    route: "/admissions",
    title: "Admissions",
    group: "Admissions",
    slots: [
      it("introSection", "Introduction"),
      it("policySection", "Admissions Policy"),
    ],
  },
  {
    id: "admissions-application-page",
    route: "/admissions/applications",
    title: "Applications",
    group: "Admissions",
    slots: [
      { slot: "videoSection", kind: "media", label: "Campus Video" },
      cards("stepsSection", "Application Process", { items: "steps" }),
      { slot: "finalCta", kind: "cta", label: "Pre-Registration CTA" },
      it("applicationProcess", "Required Documentation"),
      entries("mograHubAppBand", "MograHub App Band"),
    ],
  },
  {
    id: "admissions-book-tour-page",
    route: "/admissions/book-a-tour",
    title: "Book a Tour",
    group: "Admissions",
    slots: [
      it("introSection", "Introduction"),
      { slot: "formSection", kind: "form", label: "Tour Form" },
    ],
  },
  {
    id: "admissions-register-interest-page",
    route: "/admissions/register-your-interest",
    title: "Register Your Interest",
    group: "Admissions",
    slots: [
      it("introSection", "Introduction"),
      { slot: "formSection", kind: "form", label: "Registration Form" },
    ],
  },
  {
    id: "admissions-fees-page",
    route: "/admissions/fees",
    title: "Fees",
    group: "Admissions",
    slots: [
      it("journeySection", "Fees Journey"),
      cards("feeStructure", "Fee Structure", { items: "rows" }),
      cards("termsSection", "Fee Terms – Left Column", { items: "leftColumn" }),
      cards("termsSection.rightColumn", "Fee Terms – Right Column", { path: "termsSection", items: "rightColumn" }),
    ],
  },
  {
    id: "admissions-withdrawal-page",
    route: "/admissions/withdrawal",
    title: "Withdrawal",
    group: "Admissions",
    slots: [
      { slot: "intro", kind: "heading", label: "Introduction" },
      cards("stepsSection", "Withdrawal Steps", { items: "steps" }),
    ],
  },
  {
    id: "our-community-page",
    route: "/our-community",
    title: "Our Community",
    group: "Our Community",
    slots: [it("supportSection", "Support"), cards("linksSection", "Community Links")],
  },
  {
    id: "our-campus-page",
    route: "/our-campus",
    title: "Our Campus",
    group: "Our Community",
    slots: [
      txt("intro", "Introduction"),
      { slot: "videoSection", kind: "media", label: "Campus Video" },
      it("facilities", "Facilities"),
      it("sectionsFeature", "School Sections"),
      it("outdoorSection", "Outdoor Area and Playground"),
      it("classroomSection", "Classroom"),
      it("librarySection", "The Library"),
      it("makerspaceSection", "Makerspace"),
      it("gymSection", "Gym"),
      it("poolSection", "Swimming Pool"),
    ],
  },
  {
    id: "student-staff-wellbeing-page",
    route: "/student-staff-wellbeing",
    title: "Student & Staff Well-being",
    group: "Our Community",
    slots: [
      it("commitment", "Our Commitment"),
      cards("proactiveSection", "A Proactive Approach"),
      it("counselingSupportSection", "Counseling and Support Services"),
      it("selSection", "Social and Emotional Learning"),
      it("wellbeingFramework", "Well-being Framework"),
    ],
  },
  {
    id: "parent-involvement-page",
    route: "/parent-involvement",
    title: "Parent Involvement",
    group: "Our Community",
    slots: [
      it("partnershipSection", "Parent Partnership"),
      cards("goalsSection", "Goals of the Policy"),
    ],
  },
  {
    id: "school-calendar-page",
    route: "/school-calendar",
    title: "School Calendar",
    group: "Our Community",
    slots: [
      txt("intro", "Introduction"),
      cards("terms", "Terms"),
      { slot: "calendarDownload", kind: "cta", label: "Calendar Download" },
    ],
  },
  {
    id: "school-reports-page",
    route: "/school-reports",
    title: "School Reports",
    group: "Our Community",
    slots: [txt("intro", "Introduction"), cards("reports", "Report Documents")],
  },
  {
    id: "school-policies-page",
    route: "/school-policies",
    title: "School Policies",
    group: "Our Community",
    slots: [txt("intro", "Introduction"), it("overviewSection", "Overview"), cards("policies", "Policy Documents")],
  },
  {
    id: "student-life-page",
    route: "/student-life",
    title: "Student Life",
    group: "Student Life",
    slots: [
      txt("beyondClassroomIntro", "Introduction"),
      it("lifeFeature", "Beyond the Classroom"),
    ],
  },
  {
    id: "student-achievements-page",
    route: "/student-achievements",
    title: "Student Achievements",
    group: "Student Life",
    slots: [it("excellenceIntro", "Introduction"), cards("achievements", "Achievements")],
  },
  {
    id: "student-programs-page",
    route: "/student-programs",
    title: "Student Programs",
    group: "Student Life",
    slots: [
      it("highlightsSection", "Student Leadership Program"),
      it("objectivesSection", "Objectives of the Program"),
      it("houseCaptainsSection", "SAIS House Captain System"),
      cards("committeesSection", "Student Committees", { items: "slides" }),
      { slot: "tourIntro", kind: "heading", label: "Tour – Heading" },
    ],
  },
  {
    id: "extra-curricular-activities-page",
    route: "/extra-curricular-activities",
    title: "Extracurricular Activities",
    group: "Student Life",
    slots: [
      it("enrichingSection", "Enriching Every Student Journey"),
      { slot: "tourIntro", kind: "heading", label: "Tour – Heading" },
    ],
  },
  {
    id: "news-listing-page",
    route: "/news-events",
    title: "News & Events",
    group: "News & Events",
    slots: [{ slot: "newsListing", kind: "news", label: "News Listing Labels", path: "." }],
  },
  {
    id: "contact-page",
    route: "/contact-us",
    title: "Contact Us",
    group: "Contact & Careers",
    slots: [entries("contactInfo", "Contact Information"), entries("map", "Campus Map")],
  },
  {
    id: "careers-page",
    route: "/careers",
    title: "Careers",
    group: "Contact & Careers",
    slots: [
      it("intro", "Introduction"),
      it("safeguardingSection", "Safeguarding & Applications"),
      entries("careSection", "Candidate Requirements"),
      cards("commitmentSection", "Commitment & Qualifications", { items: "columns" }),
      entries("joinTeamSection", "Join Our Team", { items: "cards" }),
    ],
  },
];

/**
 * Prefix added to every page document id in Sanity. Keep it empty for a fresh
 * dataset. Set it (for example "site-") when the compact model is introduced
 * into a dataset that still holds documents of an older model with the same
 * ids, so both can coexist until the old ones are removed.
 */
export const PAGE_ID_PREFIX: string = "";

/** Sanity document id of a page spec. */
export const pageDocumentId = (specId: string) => `${PAGE_ID_PREFIX}${specId}`;

/** Page spec id from a Sanity document id. */
export const specIdFromDocumentId = (documentId: string) =>
  PAGE_ID_PREFIX && documentId.startsWith(PAGE_ID_PREFIX) ? documentId.slice(PAGE_ID_PREFIX.length) : documentId;

export const PAGE_SPEC_BY_ID: Record<string, PageSpec> = Object.fromEntries(
  PAGE_SPECS.map((spec) => [spec.id, spec]),
);

export const PAGE_GROUPS: string[] = Array.from(new Set(PAGE_SPECS.map((spec) => spec.group)));

export function slotLabel(pageId: string | undefined, slot: string | undefined) {
  if (!pageId || !slot) return slot || "Section";
  const found = PAGE_SPEC_BY_ID[pageId]?.slots.find((item) => item.slot === slot);
  return found?.label || slot;
}
