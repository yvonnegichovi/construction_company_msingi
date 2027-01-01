import { Minus, Plus } from "lucide-react";
import { useState } from "react";

import { services } from "@/lib/msingi-data";
import { DesignNav, font, photo, photos, SampleForm, work } from "./shared";

const pad = "px-6 lg:px-14";

export function ProjectIndex() {
  const [open, setOpen] = useState<string | undefined>(work[0]?.slug);

  return (
    <div style={font("Schibsted Grotesk")} className="bg-[#fafafa] text-black">
      <header className={`flex items-center justify-between py-6 ${pad}`}>
        <p className="text-2xl font-semibold tracking-[-0.04em]">
          Msingi<span className="text-[#d4261c]">/</span>
        </p>
        <DesignNav
          className="gap-12 text-lg"
          linkClassName="hover:underline hover:underline-offset-4"
          panelClassName="bg-black text-white"
        />
      </header>

      <h1
        className={`max-w-6xl pb-16 pt-12 text-5xl font-medium leading-none tracking-[-0.05em] sm:text-7xl lg:pb-20 lg:pt-16 lg:text-8xl ${pad}`}
      >
        The work, and the facts behind it
      </h1>

      <section id="projects" className="scroll-mt-14 border-b border-black" aria-label="Projects">
        {work.map((project) => {
          const isOpen = open === project.slug;
          return (
            <article key={project.slug} className={`border-t border-black ${pad}`}>
              <h2>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${project.slug}`}
                  onClick={() => setOpen(isOpen ? undefined : project.slug)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left text-2xl font-medium tracking-[-0.03em] hover:text-[#d4261c] sm:text-4xl"
                >
                  {project.title}
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-current sm:size-14">
                    {isOpen ? (
                      <Minus className="size-5" aria-hidden="true" />
                    ) : (
                      <Plus className="size-5" aria-hidden="true" />
                    )}
                  </span>
                </button>
              </h2>
              <div id={`panel-${project.slug}`} hidden={!isOpen} className="pb-12">
                <div className="grid gap-8 lg:grid-cols-[1fr_2fr_1fr] lg:gap-12">
                  <dl className="self-start text-lg">
                    {(
                      [
                        ["Location", project.place],
                        ["Type", project.category],
                        ["Stage", project.status],
                        ["Completion", project.completionDate],
                      ] as const
                    ).map(([label, value]) => (
                      <div
                        key={label}
                        className="flex justify-between gap-4 border-b border-black/30 py-3"
                      >
                        <dt className="text-black/65">{label}</dt>
                        <dd className="text-right font-medium">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <img
                    src={photo(project.photo, 1300)}
                    alt=""
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover"
                  />
                  <p className="text-lg leading-8">{project.description}</p>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section id="services" className={`grid scroll-mt-14 gap-12 py-24 lg:grid-cols-2 ${pad}`}>
        <img
          src={photo(photos.builder, 1200)}
          alt=""
          loading="lazy"
          className="h-96 w-full object-cover lg:h-full"
        />
        <ul className="grid gap-9">
          {services.map((service) => (
            <li key={service.slug}>
              <h2 className="text-3xl font-medium tracking-[-0.03em]">{service.title}</h2>
              <p className="mt-2 max-w-lg text-lg leading-8 text-black/70">
                {service.shortDescription}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="scroll-mt-14 bg-[#d4261c] py-20 text-white">
        <div className={`grid gap-12 lg:grid-cols-2 ${pad}`}>
          <h2 className="text-5xl font-medium leading-none tracking-[-0.045em] sm:text-7xl">
            Add yours to the list
          </h2>
          <SampleForm
            fieldClassName="border border-white bg-transparent"
            buttonClassName="bg-white text-black hover:bg-black hover:text-white"
            buttonLabel="Send"
          />
        </div>
      </section>
    </div>
  );
}
