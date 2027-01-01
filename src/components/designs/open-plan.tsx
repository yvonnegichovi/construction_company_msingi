import { ArrowRight } from "lucide-react";

import { services } from "@/lib/msingi-data";
import { DesignNav, font, photo, photos, SampleForm, work } from "./shared";

const wrap = "mx-auto max-w-[1200px] px-6 lg:px-10";

export function OpenPlan() {
  const [, lead, ...others] = work;

  return (
    <div style={font("Onest")} className="bg-white text-[#20302b]">
      <header className={`flex items-center justify-between py-7 ${wrap}`}>
        <p className="text-2xl font-semibold tracking-[-0.03em] text-[#c8402a]">Msingi</p>
        <DesignNav
          className="gap-10"
          linkClassName="border-b border-transparent pb-1 hover:border-[#c8402a]"
          panelClassName="bg-[#eef2ef] text-[#20302b]"
        />
      </header>

      <section className={`pb-16 pt-14 text-center lg:pt-20 ${wrap}`}>
        <h1 className="mx-auto max-w-4xl text-5xl font-medium leading-[1.05] tracking-[-0.045em] sm:text-7xl">
          Rooms to live in, made by people who listen
        </h1>
        <p className="mx-auto mt-7 max-w-xl text-lg leading-8 text-[#52625c]">
          We design and build homes for Kenyan families, whether you live down the road or send
          money from abroad.
        </p>
      </section>

      {lead && (
        <section className={`pb-24 ${wrap}`}>
          <img
            src={photo(lead.photo, 1700)}
            alt=""
            className="h-80 w-full object-cover sm:h-[520px]"
          />
          <div className="mt-6 grid gap-4 md:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className="text-2xl font-medium tracking-[-0.02em]">{lead.title}</h2>
              <p className="mt-1 text-[#c8402a]">{lead.place}</p>
            </div>
            <p className="leading-7 text-[#52625c]">{lead.description}</p>
          </div>
        </section>
      )}

      <section id="services" className="scroll-mt-14 bg-[#20302b] py-24 text-white">
        <div className={`grid gap-12 lg:grid-cols-2 ${wrap}`}>
          <div>
            <h2 className="text-4xl font-medium leading-tight tracking-[-0.035em] sm:text-5xl">
              As much help as you need
            </h2>
            <img
              src={photo(photos.interior, 900)}
              alt=""
              loading="lazy"
              className="mt-10 h-72 w-full object-cover"
            />
          </div>
          <ul className="grid content-start gap-7">
            {services.map((service) => (
              <li key={service.slug}>
                <h3 className="text-xl font-medium">{service.title}</h3>
                <p className="mt-1.5 leading-7 text-white/75">{service.shortDescription}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="projects" className={`scroll-mt-14 py-24 ${wrap}`}>
        <h2 className="text-4xl font-medium tracking-[-0.035em] sm:text-5xl">Recent places</h2>
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {others.map((project, index) => (
            <article key={project.slug} className={index % 2 ? "md:translate-y-24" : ""}>
              <img
                src={photo(project.photo, 1000)}
                alt=""
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
              <h3 className="mt-5 text-2xl font-medium tracking-[-0.02em]">{project.title}</h3>
              <p className="mt-1 text-[#52625c]">
                {project.category} in {project.place}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="scroll-mt-14 pb-24 md:pt-24">
        <div className={wrap}>
          <div className="grid gap-10 bg-[#fbeae6] p-7 sm:p-12 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl font-medium leading-tight tracking-[-0.035em]">
                Come and see a finished home
              </h2>
              <p className="mt-5 max-w-sm leading-7">
                The easiest way to judge a builder is to stand in something they built. We will
                arrange a visit.
              </p>
              <a
                href="#projects"
                className="mt-6 inline-flex items-center gap-2 font-semibold text-[#a8301c]"
              >
                Look at projects
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
            <SampleForm
              fieldClassName="border border-[#a98c85] bg-white"
              buttonClassName="bg-[#c8402a] text-white hover:bg-[#a8301c]"
              buttonLabel="Arrange a visit"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
