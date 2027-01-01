import { useId, useState, type CSSProperties, type MouseEvent } from "react";

import { projects } from "@/lib/msingi-data";

export const photo = (id: string, width = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

export const photos = {
  tower: "1781504842018-c51ce0dac23f",
  house: "1651151084802-867d6a55dd25",
  earthworks: "1563550473170-f91617e5dc7e",
  civic: "1665986127754-25c3100880be",
  apartments: "1738007709959-4b029d0c5708",
  coastal: "1673902205653-98d0c3cd3ae0",
  skyline: "1669127300649-940337f1487e",
  viaduct: "1645083802308-9ece343f714a",
  cranes: "1758875168808-72bc8dd1c5bf",
  frame: "1709714398528-eb8b8df26732",
  roofers: "1740825961434-e9287638592b",
  crew: "1773844389459-110d2b5e18e2",
  builder: "1581141849291-1125c7b692b5",
  engineer: "1621905252507-b35492cc74b4",
  electrician: "1621905251189-08b45d6a269e",
  meeting: "1573167710701-35950a41e251",
  interior: "1658218635253-64728f6234be",
} as const;

const workPhotos: Record<string, string> = {
  "mwangaza-commercial-centre": photos.tower,
  "greenfields-residential-development": photos.house,
  "eastern-bypass-drainage-works": photos.earthworks,
  "lakeside-institutional-complex": photos.civic,
  "ridgeview-apartment-development": photos.apartments,
  "coastal-business-centre": photos.coastal,
};

/** The sample projects, with photos picked to suit these designs. */
export const work = projects.map((project) => ({
  ...project,
  place: `${project.town}, ${project.county}`,
  photo: workPhotos[project.slug] ?? photos.cranes,
}));

export const sections = [
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const font = (family: string, fallback = "sans-serif"): CSSProperties => ({
  fontFamily: `"${family}", ${fallback}`,
});

interface DesignNavProps {
  className?: string;
  linkClassName?: string;
  /** Colours for the small-screen menu button and its panel. */
  panelClassName: string;
}

export function DesignNav({ className = "", linkClassName = "", panelClassName }: DesignNavProps) {
  const close = (event: MouseEvent) =>
    event.currentTarget.closest("details")?.removeAttribute("open");

  return (
    <>
      <nav className={`hidden items-center md:flex ${className}`} aria-label="Sample navigation">
        {sections.map((item) => (
          <a key={item.href} href={item.href} className={linkClassName}>
            {item.label}
          </a>
        ))}
      </nav>
      <details className="relative z-20 md:hidden">
        <summary
          className={`cursor-pointer list-none px-4 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden ${panelClassName}`}
        >
          Menu
        </summary>
        <nav
          className={`absolute right-0 top-full mt-1 grid w-48 shadow-xl ${panelClassName}`}
          aria-label="Sample mobile navigation"
        >
          {sections.map((item) => (
            <a key={item.href} href={item.href} onClick={close} className="px-5 py-3.5">
              {item.label}
            </a>
          ))}
        </nav>
      </details>
    </>
  );
}

interface SampleFormProps {
  fieldClassName: string;
  buttonClassName: string;
  buttonLabel?: string;
}

/** Shows how an enquiry form would look. It never sends anything. */
export function SampleForm({
  fieldClassName,
  buttonClassName,
  buttonLabel = "Request a quote",
}: SampleFormProps) {
  const id = useId();
  const [submitted, setSubmitted] = useState(false);
  const field = `mt-1.5 block w-full px-3.5 py-3 text-base ${fieldClassName}`;

  return (
    <form
      className="grid gap-4 text-left text-sm font-medium"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <label htmlFor={`${id}-name`}>
        Your name
        <input id={`${id}-name`} required autoComplete="name" className={field} />
      </label>
      <label htmlFor={`${id}-phone`}>
        Phone number
        <input id={`${id}-phone`} type="tel" required autoComplete="tel" className={field} />
      </label>
      <label htmlFor={`${id}-message`}>
        What would you like to build?
        <textarea id={`${id}-message`} rows={3} className={field} />
      </label>
      <button type="submit" className={`px-6 py-4 font-semibold ${buttonClassName}`}>
        {buttonLabel}
      </button>
      <p aria-live="polite" className="min-h-5">
        {submitted && "This is a sample form, so nothing was sent."}
      </p>
    </form>
  );
}
