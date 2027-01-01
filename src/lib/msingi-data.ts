export type ProjectCategory = "Residential" | "Commercial" | "Institutional" | "Infrastructure";
export type ProjectStatus = "Ongoing" | "Completed" | "Planning";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  county: string;
  town: string;
  status: ProjectStatus;
  clientCategory: string;
  startDate: string;
  completionDate: string;
  description: string;
  scope: string[];
  image: string;
  gallery: string[];
}

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  scope: string[];
  deliverables: string[];
  faqs: { question: string; answer: string }[];
}

export interface DocumentItem {
  title: string;
  category: string;
  format: string;
  date: string;
  file: string;
}

export const demoNote = "Fictional demonstration content. No real company, clients, projects or credentials are represented.";

const photo = (id: string, width = 1100) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const projects: Project[] = [
  {
    slug: "mwangaza-commercial-centre",
    title: "Mwangaza Commercial Centre",
    category: "Commercial",
    county: "Nairobi",
    town: "Upper Hill",
    status: "Completed",
    clientCategory: "Private developer — illustrative",
    startDate: "March 2023",
    completionDate: "November 2024",
    description: "An illustrative mixed-use workplace concept balancing efficient commercial floorplates with shaded public edges and a welcoming street presence.",
    scope: ["Commercial building construction", "Structural coordination", "Building services coordination", "Quality and handover planning"],
    image: photo("photo-1486406146926-c627a92ad1ab"),
    gallery: [photo("photo-1486406146926-c627a92ad1ab", 1500), photo("photo-1487958449943-2429e8be8625", 1200), photo("photo-1497366754035-f200968a6e72", 1200)],
  },
  {
    slug: "greenfields-residential-development",
    title: "Greenfields Residential Development",
    category: "Residential",
    county: "Kiambu",
    town: "Ruiru",
    status: "Ongoing",
    clientCategory: "Residential developer — illustrative",
    startDate: "May 2025",
    completionDate: "December 2027",
    description: "A demonstration residential scheme imagined around durable finishes, connected shared spaces and a clear, phased delivery plan.",
    scope: ["Residential block construction", "Site infrastructure coordination", "Finishing works", "Construction supervision"],
    image: photo("photo-1600607687939-ce8a6c25118c"),
    gallery: [photo("photo-1600607687939-ce8a6c25118c", 1500), photo("photo-1600566753086-00f18fb6b3ea", 1200), photo("photo-1600210492486-724fe5c67fb0", 1200)],
  },
  {
    slug: "eastern-bypass-drainage-works",
    title: "Eastern Bypass Drainage Works",
    category: "Infrastructure",
    county: "Machakos",
    town: "Athi River",
    status: "Ongoing",
    clientCategory: "Public infrastructure scenario — illustrative",
    startDate: "January 2026",
    completionDate: "August 2026",
    description: "An illustrative civil works package focused on drainage resilience, staged traffic management and careful interface planning.",
    scope: ["Stormwater drainage works", "Earthworks and trenching", "Traffic and access staging", "Site quality inspections"],
    image: photo("photo-1519501025264-65ba15a82390"),
    gallery: [photo("photo-1519501025264-65ba15a82390", 1500), photo("photo-1541888946425-d81bb19240f5", 1200), photo("photo-1473448912268-2022ce9509d8", 1200)],
  },
  {
    slug: "lakeside-institutional-complex",
    title: "Lakeside Institutional Complex",
    category: "Institutional",
    county: "Kisumu",
    town: "Kisumu Central",
    status: "Planning",
    clientCategory: "Institutional client scenario — illustrative",
    startDate: "September 2026",
    completionDate: "April 2028",
    description: "A concept for a flexible institutional campus with legible arrival, durable shared spaces and maintainability considered from the outset.",
    scope: ["Pre-construction coordination", "Building construction planning", "Structural design coordination", "Operational handover planning"],
    image: photo("photo-1497366216548-37526070297c"),
    gallery: [photo("photo-1497366216548-37526070297c", 1500), photo("photo-1497366754035-f200968a6e72", 1200), photo("photo-1487958449943-2429e8be8625", 1200)],
  },
  {
    slug: "ridgeview-apartment-development",
    title: "Ridgeview Apartment Development",
    category: "Residential",
    county: "Nakuru",
    town: "Nakuru Town",
    status: "Completed",
    clientCategory: "Private residential client scenario — illustrative",
    startDate: "February 2022",
    completionDate: "October 2023",
    description: "A fictional apartment development study exploring an efficient structural grid, daylight-conscious planning and robust shared circulation.",
    scope: ["Apartment construction", "Structural works", "Common-area finishes", "Practical completion coordination"],
    image: photo("photo-1600566753190-17f0baa2a6c3"),
    gallery: [photo("photo-1600566753190-17f0baa2a6c3", 1500), photo("photo-1600607687920-4e2a09cf159d", 1200), photo("photo-1600607687920-4e2a09cf159d", 1100)],
  },
  {
    slug: "coastal-business-centre",
    title: "Coastal Business Centre",
    category: "Commercial",
    county: "Mombasa",
    town: "Nyali",
    status: "Planning",
    clientCategory: "Commercial client scenario — illustrative",
    startDate: "November 2026",
    completionDate: "June 2028",
    description: "A demonstration commercial concept with durable exterior materials, adaptable workspace and a considered coastal-site response.",
    scope: ["Commercial design coordination", "Construction planning", "Materials and finishes coordination", "Project management"],
    image: photo("photo-1487958449943-2429e8be8625"),
    gallery: [photo("photo-1487958449943-2429e8be8625", 1500), photo("photo-1497366754035-f200968a6e72", 1200), photo("photo-1486406146926-c627a92ad1ab", 1200)],
  },
];

export const services: Service[] = [
  { slug: "building-construction", title: "Building Construction", shortDescription: "Well-coordinated construction for residential, commercial and institutional projects.", description: "A delivery-minded approach from mobilisation through close-out, supported by clear site coordination, quality checks and communication.", image: photo("photo-1486406146926-c627a92ad1ab"), scope: ["Residential and multi-unit buildings", "Commercial and office developments", "Institutional facilities", "Contractor and specialist coordination"], deliverables: ["Project mobilisation plan", "Construction progress updates", "Quality inspection records", "Handover and close-out support"], faqs: [{ question: "Which project sizes can you support?", answer: "The demonstration scope includes projects from individual buildings to multi-phase developments; suitability depends on a project-specific assessment." }, { question: "How is progress communicated?", answer: "The illustrative approach uses planned progress reviews, site coordination notes and clear decision tracking." }] },
  { slug: "civil-engineering", title: "Civil Engineering", shortDescription: "Siteworks, drainage and infrastructure delivery shaped around place and purpose.", description: "Civil engineering support for enabling works, stormwater systems and practical site infrastructure, with sequencing and interfaces considered early.", image: photo("photo-1541888946425-d81bb19240f5"), scope: ["Earthworks and site preparation", "Stormwater and drainage systems", "Access roads and external works", "Utility and infrastructure coordination"], deliverables: ["Site assessment notes", "Works and staging plan", "Inspection checkpoints", "Completion records"], faqs: [{ question: "Can civil works be phased?", answer: "Yes. Phasing can be considered around site access, safety and adjoining works during project planning." }, { question: "Do you coordinate with other consultants?", answer: "Coordination can be included in the proposed project delivery structure." }] },
  { slug: "structural-engineering", title: "Structural Engineering", shortDescription: "Thoughtful structural coordination from early design through construction.", description: "Structural engineering coordination focuses on buildability, design interfaces and an understandable review path for project decisions.", image: photo("photo-1511818966892-d7d671e672a2"), scope: ["Concept and feasibility coordination", "Structural design coordination", "Buildability review", "Construction-stage technical coordination"], deliverables: ["Design coordination register", "Review comments and actions", "Technical query tracking", "Structural inspection schedule"], faqs: [{ question: "When should we involve structural coordination?", answer: "Early involvement can help identify design interfaces and buildability questions before construction begins." }, { question: "Can you review existing drawings?", answer: "Existing project information can be reviewed as part of a defined consultancy brief." }] },
  { slug: "renovation-finishing", title: "Renovation & Finishing", shortDescription: "Careful upgrades, remodelling and finishing work in occupied or active settings.", description: "Renovation and finishing support balances workmanship, practical sequencing and protection of surrounding operations.", image: photo("photo-1600607687939-ce8a6c25118c"), scope: ["Interior and exterior upgrades", "Space remodelling", "Finishes and fit-out coordination", "Defect review and making good"], deliverables: ["Condition and scope notes", "Finishes schedule", "Work sequencing plan", "Completion and snagging list"], faqs: [{ question: "Can renovation happen in stages?", answer: "Phased work can be planned around access, noise and the needs of the occupied space." }, { question: "Are finishes selected with the client?", answer: "Finishes are confirmed against the project brief, cost plan and maintenance requirements." }] },
  { slug: "design-consultancy", title: "Design & Consultancy", shortDescription: "Practical project advice that connects design intent with delivery needs.", description: "Early-stage consultancy helps teams clarify requirements, understand constraints and prepare for confident procurement and delivery decisions.", image: photo("photo-1503387762-592deb58ef4e"), scope: ["Project brief development", "Feasibility and site review", "Design and consultant coordination", "Procurement and tender support"], deliverables: ["Project brief summary", "Options and constraints review", "Consultant coordination notes", "Procurement-ready scope outline"], faqs: [{ question: "Can you join a project before a design is complete?", answer: "Early review can help clarify scope, delivery constraints and consultant interfaces." }, { question: "Can consultancy be a standalone service?", answer: "Yes. A focused consultancy scope may be considered separately from construction delivery." }] },
  { slug: "project-management", title: "Project Management", shortDescription: "Structured planning, reporting and coordination from project start to handover.", description: "Project management keeps scope, time, cost, risk and communication visible through a consistent review rhythm.", image: photo("photo-1497366216548-37526070297c"), scope: ["Programme and milestone coordination", "Cost and change tracking", "Risk and decision management", "Stakeholder and site coordination"], deliverables: ["Project controls plan", "Milestone and issue registers", "Progress reporting cadence", "Handover readiness review"], faqs: [{ question: "What information is needed to start?", answer: "A project brief, site information, target milestones and known constraints form a useful starting point." }, { question: "How often are updates shared?", answer: "The reporting rhythm is agreed with the project team and adjusted to the delivery phase." }] },
];

export const team = [
  { name: "Amina Wanjiku", role: "Managing Director · Demonstration profile", image: photo("photo-1580489944761-15a19d654956", 520), bio: "A fictional leadership profile focused on collaborative delivery and clear project governance." },
  { name: "Peter Kilonzo", role: "Head of Engineering · Demonstration profile", image: photo("photo-1500648767791-00dcc994a43e", 520), bio: "A fictional technical profile centred on practical engineering coordination and buildability." },
  { name: "Daniel Otieno", role: "Construction Manager · Demonstration profile", image: photo("photo-1506794778202-cad84cf45f1d", 520), bio: "A fictional site leadership profile focused on sequencing, quality and safe operations." },
];

export const jobs = [
  { title: "Project Engineer", location: "Nairobi · illustrative vacancy", type: "Full time", deadline: "30 September 2027", description: "Support project coordination, technical reviews and clear reporting across a demonstration portfolio." },
  { title: "Quantity Surveyor", location: "Nairobi · illustrative vacancy", type: "Full time", deadline: "15 October 2027", description: "Contribute to cost planning, procurement documentation and change tracking in a collaborative team." },
];

export const documents: DocumentItem[] = [
  { title: "Company Profile — Sample", category: "Company Profile", format: "TXT · Demo file", date: "01 Jan 2027", file: "/documents/company-profile-demo.txt" },
  { title: "Capability Statement — Sample", category: "Capability Statement", format: "TXT · Demo file", date: "01 Jan 2027", file: "/documents/capability-statement-demo.txt" },
  { title: "Credentials Register — Unverified", category: "Certifications & Compliance", format: "TXT · Demo file", date: "01 Jan 2027", file: "/documents/compliance-placeholder-demo.txt" },
  { title: "Quality Management Policy — Sample", category: "Quality Management", format: "TXT · Demo file", date: "01 Jan 2027", file: "/documents/quality-policy-demo.txt" },
  { title: "Health & Safety Policy — Sample", category: "Health & Safety", format: "TXT · Demo file", date: "01 Jan 2027", file: "/documents/safety-policy-demo.txt" },
  { title: "Environmental Policy — Sample", category: "Environmental Policy", format: "TXT · Demo file", date: "01 Jan 2027", file: "/documents/environmental-policy-demo.txt" },
  { title: "Procurement Checklist — Sample", category: "Procurement Resources", format: "TXT · Demo file", date: "01 Jan 2027", file: "/documents/procurement-checklist-demo.txt" },
];

export const projectCategories = ["All Projects", "Residential", "Commercial", "Institutional", "Infrastructure"] as const;
export const counties = ["All counties", "Nairobi", "Kiambu", "Machakos", "Kisumu", "Nakuru", "Mombasa"] as const;
export const projectStatuses = ["All statuses", "Ongoing", "Completed", "Planning"] as const;

export interface ProjectFilters {
  search: string;
  category: string;
  county: string;
  status: string;
}

export function filterProjects(items: Project[], filters: ProjectFilters): Project[] {
  const query = filters.search.trim().toLocaleLowerCase();
  return items.filter((project) => {
    const textMatch = !query || `${project.title} ${project.town} ${project.county} ${project.category}`.toLocaleLowerCase().includes(query);
    return textMatch && (filters.category === "All Projects" || project.category === filters.category)
      && (filters.county === "All counties" || project.county === filters.county)
      && (filters.status === "All statuses" || project.status === filters.status);
  });
}