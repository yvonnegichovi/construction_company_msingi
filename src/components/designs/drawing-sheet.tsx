import { services } from "@/lib/msingi-data";
import { DesignNav, font, photo, SampleForm, work } from "./shared";

const wrap = "mx-auto max-w-[1280px] px-6 lg:px-10";
const mono = font("JetBrains Mono", "monospace");
const grid = {
  backgroundImage:
    "linear-gradient(#6fb7ff14 1px, transparent 1px), linear-gradient(90deg, #6fb7ff14 1px, transparent 1px)",
  backgroundSize: "40px 40px",
};

const floors = [0, 1, 2, 3, 4, 5];
const bays = [0, 1, 2, 3];

/** A front elevation of a small building: 4 bays of 6 m and 6 floors of 3 m. */
function Elevation() {
  return (
    <svg
      viewBox="0 0 560 560"
      role="img"
      aria-label="Technical drawing of a six-storey building, 24 metres wide and 18 metres tall"
      className="w-full"
      fill="none"
      stroke="#6fb7ff"
      strokeWidth="1.5"
    >
      <rect x="1" y="1" width="558" height="558" strokeOpacity="0.5" />
      {bays.concat(4).map((bay) => (
        <g key={bay}>
          <path d={`M${140 + bay * 80} 62V470`} strokeOpacity="0.35" strokeDasharray="10 4 2 4" />
          <circle cx={140 + bay * 80} cy="46" r="15" />
          <text
            x={140 + bay * 80}
            y="51"
            textAnchor="middle"
            fill="#cfe6ff"
            stroke="none"
            fontSize="14"
          >
            {"ABCDE"[bay]}
          </text>
        </g>
      ))}
      {floors.map((floor) => (
        <g key={floor}>
          <path d={`M140 ${98 + floor * 60}H460`} strokeWidth="3" />
          {bays.map((bay) =>
            floor === 5 && bay === 1 ? (
              <path key={bay} d="M238 458V412H282V458M260 412V458" />
            ) : (
              <rect
                key={bay}
                x={154 + bay * 80}
                y={114 + floor * 60}
                width="52"
                height="28"
                fill="#6fb7ff"
                fillOpacity="0.14"
              />
            ),
          )}
        </g>
      ))}
      <path d="M140 98V458M460 98V458" strokeWidth="3" />
      <path d="M380 458L460 98M460 458L380 98" strokeOpacity="0.7" />
      <path d="M60 458H520" strokeWidth="3" />
      <path d="M70 470l12-12M110 470l12-12M470 470l12-12M500 470l12-12" />
      <path d="M100 98V458M92 98h16M92 458h16M140 496H460M140 488v16M460 488v16" />
      <g fill="#cfe6ff" stroke="none" fontSize="14">
        <text x="300" y="520" textAnchor="middle">
          24.0 m
        </text>
        <text transform="translate(88 278) rotate(-90)" textAnchor="middle">
          18.0 m
        </text>
        <text x="20" y="545">
          Front elevation
        </text>
        <text x="540" y="545" textAnchor="end">
          Scale 1:200
        </text>
      </g>
    </svg>
  );
}

export function DrawingSheet() {
  return (
    <div style={font("Archivo")} className="bg-[#0d1b2e] text-[#eaf3ff]">
      <div style={grid}>
        <header className={`flex items-center justify-between py-6 ${wrap}`}>
          <p className="border-2 border-[#6fb7ff] px-3 py-1.5 text-lg font-extrabold">MSINGI</p>
          <DesignNav
            className="gap-9 font-medium"
            linkClassName="hover:text-[#6fb7ff]"
            panelClassName="bg-[#1a3050] text-[#eaf3ff]"
          />
        </header>
        <section
          className={`grid items-center gap-12 pb-20 pt-10 lg:grid-cols-[1.1fr_1fr] ${wrap}`}
        >
          <div>
            <h1 className="text-5xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-7xl">
              Drawn right, <span className="text-[#6fb7ff]">built once.</span>
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-8 text-[#eaf3ff]/85">
              Structural and civil engineering with every clash found on paper, before it costs you
              on site.
            </p>
            <div className="mt-9 flex flex-wrap gap-3 font-semibold">
              <a
                href="#contact"
                className="bg-[#6fb7ff] px-7 py-4 text-[#0d1b2e] hover:bg-[#9accff]"
              >
                Send us your drawings
              </a>
              <a
                href="#services"
                className="border border-[#6fb7ff] px-7 py-4 hover:bg-[#6fb7ff]/15"
              >
                What we check
              </a>
            </div>
          </div>
          <div style={mono} className="bg-[#0d1b2e]">
            <Elevation />
          </div>
        </section>
      </div>

      <section id="services" className="scroll-mt-14 border-y border-[#6fb7ff]/40 py-20">
        <div className={wrap}>
          <h2 className="text-4xl font-extrabold tracking-[-0.02em] sm:text-5xl">
            From survey to sign-off
          </h2>
          <div className="mt-12 grid border-l border-t border-[#6fb7ff]/40 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.slug} className="border-b border-r border-[#6fb7ff]/40 p-7">
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="mt-3 leading-7 text-[#eaf3ff]/80">{service.shortDescription}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className={`scroll-mt-14 py-20 ${wrap}`}>
        <h2 className="text-4xl font-extrabold tracking-[-0.02em] sm:text-5xl">Recent work</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {work.slice(0, 3).map((project) => (
            <article key={project.slug} className="border border-[#6fb7ff]/60 p-3">
              <img
                src={photo(project.photo, 800)}
                alt=""
                loading="lazy"
                className="h-60 w-full object-cover"
              />
              <h3 className="mt-5 px-2 text-xl font-bold">{project.title}</h3>
              <dl style={mono} className="mt-4 grid gap-1.5 px-2 pb-3 text-sm text-[#cfe6ff]">
                <div className="flex justify-between gap-3">
                  <dt>Location</dt>
                  <dd>{project.county}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt>Status</dt>
                  <dd>{project.status}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="scroll-mt-14 bg-[#eaf3ff] py-20 text-[#0d1b2e]">
        <div className={`grid gap-12 lg:grid-cols-2 ${wrap}`}>
          <div>
            <h2 className="text-4xl font-extrabold tracking-[-0.02em] sm:text-5xl">
              Have drawings already?
            </h2>
            <p className="mt-5 max-w-md text-lg leading-8">
              Tell us what stage they are at. We will say what is missing and what it takes to get
              them approved.
            </p>
          </div>
          <SampleForm
            fieldClassName="border border-[#0d1b2e] bg-white"
            buttonClassName="bg-[#0d1b2e] text-white hover:bg-[#1f3c63]"
            buttonLabel="Ask for a review"
          />
        </div>
      </section>
    </div>
  );
}
