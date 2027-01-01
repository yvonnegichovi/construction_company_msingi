import { services } from "@/lib/msingi-data";
import { DesignNav, font, photo, photos, SampleForm, work } from "./shared";

const wrap = "mx-auto max-w-[1200px] px-6 lg:px-10";
const heading = font("Source Serif 4", "serif");

const figures = [
  { value: "18", label: "years in practice" },
  { value: "140", label: "people on staff" },
  { value: "21", label: "counties served" },
  { value: "96", label: "projects handed over" },
];

const sectors = [
  { name: "Water and drainage", photo: photos.earthworks },
  { name: "Public buildings", photo: photos.civic },
  { name: "Housing", photo: photos.apartments },
];

export function PublicWorks() {
  return (
    <div style={font("Source Sans 3")} className="bg-white text-lg text-[#1d2b3a]">
      <header className="bg-[#173a5e] text-white">
        <div className={`flex items-center justify-between py-5 ${wrap}`}>
          <p style={heading} className="text-2xl font-bold">
            Msingi Consulting
          </p>
          <DesignNav
            className="gap-9"
            linkClassName="border-b-2 border-transparent py-1 hover:border-[#e5b04a]"
            panelClassName="bg-[#0f2943] text-white"
          />
        </div>
      </header>

      <section className="relative">
        <img
          src={photo(photos.viaduct, 1900)}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-[#173a5e]/75" />
        <div
          className={`relative flex min-h-[560px] flex-col items-center justify-center py-24 text-center text-white ${wrap}`}
        >
          <h1
            style={heading}
            className="max-w-4xl text-balance text-5xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-6xl"
          >
            Infrastructure for the next fifty years
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8">
            Advice, design and supervision for county governments, water companies and public
            institutions across Kenya.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3 font-semibold">
            <a
              href="#projects"
              className="rounded bg-[#e5b04a] px-7 py-3.5 text-[#1d2b3a] hover:bg-[#f0c570]"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="rounded border border-white px-7 py-3.5 hover:bg-white/15"
            >
              Contact an office
            </a>
          </div>
        </div>
      </section>

      <dl className="bg-[#0f2943] text-white">
        <div className={`grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4 ${wrap}`}>
          {figures.map((figure) => (
            <div key={figure.label} className="flex flex-col-reverse text-center">
              <dt className="text-white/80">{figure.label}</dt>
              <dd style={heading} className="text-5xl font-bold">
                {figure.value}
              </dd>
            </div>
          ))}
        </div>
      </dl>

      <section className={`py-20 ${wrap}`}>
        <h2 style={heading} className="text-4xl font-bold tracking-[-0.01em]">
          Where we work
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {sectors.map((sector) => (
            <figure key={sector.name}>
              <img
                src={photo(sector.photo, 800)}
                alt=""
                loading="lazy"
                className="h-64 w-full rounded object-cover"
              />
              <figcaption style={heading} className="mt-4 text-2xl font-semibold">
                {sector.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="services" className="scroll-mt-14 bg-[#eef3f8] py-20">
        <div className={`grid gap-10 lg:grid-cols-[1fr_2fr] ${wrap}`}>
          <h2 style={heading} className="text-4xl font-bold">
            Services
          </h2>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {services.map((service) => (
              <div key={service.slug}>
                <dt style={heading} className="text-xl font-semibold text-[#173a5e]">
                  {service.title}
                </dt>
                <dd className="mt-1.5 leading-7">{service.shortDescription}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="projects" className={`scroll-mt-14 py-20 ${wrap}`}>
        <h2 style={heading} className="text-4xl font-bold">
          Project record
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead className="border-b-2 border-[#173a5e]">
              <tr>
                {["Project", "Sector", "Location", "Status"].map((column) => (
                  <th key={column} scope="col" className="py-3 pr-6 font-semibold">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {work.map((project) => (
                <tr key={project.slug} className="border-b border-[#c5d1dc]">
                  <th scope="row" className="py-4 pr-6 font-semibold text-[#173a5e]">
                    {project.title}
                  </th>
                  <td className="py-4 pr-6">{project.category}</td>
                  <td className="py-4 pr-6">{project.place}</td>
                  <td className="py-4">{project.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="contact" className="scroll-mt-14 bg-[#173a5e] py-20 text-white">
        <div className={`grid gap-12 lg:grid-cols-2 ${wrap}`}>
          <div>
            <h2 style={heading} className="text-4xl font-bold">
              Speak to our tender team
            </h2>
            <p className="mt-5 max-w-md leading-8">
              Send an invitation to bid, or ask for our NCA registration, tax compliance and
              references.{" "}
            </p>
            <img
              src={photo(photos.meeting, 900)}
              alt=""
              loading="lazy"
              className="mt-8 h-72 w-full rounded object-cover"
            />
          </div>
          <SampleForm
            fieldClassName="rounded border border-white/50 bg-white text-[#1d2b3a]"
            buttonClassName="rounded bg-[#e5b04a] text-[#1d2b3a] hover:bg-[#f0c570]"
            buttonLabel="Send enquiry"
          />
        </div>
      </section>
    </div>
  );
}
