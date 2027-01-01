import { whatsappLink } from "@/lib/site";

export interface DesignIdea {
  slug: string;
  name: string;
  description: string;
  suits: string;
  /** Google Fonts families used by this design only. */
  fonts: string;
}

/** The order here is the order in the gallery. Each slug needs a page in components/designs. */
export const designIdeas: DesignIdea[] = [
  {
    slug: "night-site",
    name: "Night Site",
    description: "A full-screen site photo in deep navy, with orange buttons and three promises.",
    suits: "Large contractors and engineering firms",
    fonts: "Plus+Jakarta+Sans:wght@400;500;600;700",
  },
  {
    slug: "cut-corner",
    name: "Cut Corner",
    description:
      "Bright and friendly, with angled photo corners and a project list you can filter.",
    suits: "Builders with many projects to show",
    fonts: "Barlow:wght@400;500;600&family=Barlow+Condensed:wght@500;600",
  },
  {
    slug: "bronze-frame",
    name: "Bronze Frame",
    description: "Dark charcoal and bronze, large type and very little else on the screen.",
    suits: "Structural engineers and premium builders",
    fonts: "Hanken+Grotesk:ital,wght@0,400;0,500;0,600;1,300",
  },
  {
    slug: "open-plan",
    name: "Open Plan",
    description: "Plenty of white space, one lead project and a staggered portfolio.",
    suits: "Design and build companies, home builders",
    fonts: "Onest:wght@400;500;600",
  },
  {
    slug: "public-works",
    name: "Public Works",
    description: "A formal look with serif headings, key figures and work grouped by sector.",
    suits: "Consultants who bid for public tenders",
    fonts: "Source+Sans+3:wght@400;600&family=Source+Serif+4:wght@600;700",
  },
  {
    slug: "quote-first",
    name: "Quote First",
    description: "A quote form on the first screen, followed by how the work happens.",
    suits: "Companies that want more enquiries",
    fonts: "Bitter:wght@600;700&family=Work+Sans:wght@400;500;600",
  },
  {
    slug: "project-index",
    name: "Project Index",
    description: "Black, white and one red. Projects open in place, with their facts beside them.",
    suits: "Architects and developers",
    fonts: "Schibsted+Grotesk:wght@400;500;600",
  },
  {
    slug: "drawing-sheet",
    name: "Drawing Sheet",
    description: "Built around a technical drawing, with blue lines on a dark background.",
    suits: "Structural, civil and survey practices",
    fonts: "Archivo:wght@400;500;700;800&family=JetBrains+Mono:wght@400;500",
  },
  {
    slug: "site-board",
    name: "Site Board",
    description:
      "Yellow and black like a site sign, with contact details first and common questions.",
    suits: "Local contractors and renovation teams",
    fonts: "Figtree:wght@400;500;600;700",
  },
];

export const designFontsHref = (design: DesignIdea) =>
  `https://fonts.googleapis.com/css2?family=${design.fonts}&display=swap`;

export const designEnquiryLink = (design: DesignIdea) =>
  whatsappLink(
    `Hello Yvonne, I like the "${design.name}" design idea and would like a website in this style for my company.`,
  );
