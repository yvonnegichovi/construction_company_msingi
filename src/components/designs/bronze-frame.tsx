import { ArrowRight } from "lucide-react";

import { services } from "@/lib/msingi-data";
import { DesignNav, font, photo, photos, SampleForm, work } from "./shared";

const wrap = "mx-auto max-w-[1280px] px-6 lg:px-10";

export function BronzeFrame() {
  return (
    <div style={font("Hanken Grotesk")} className="bg-[#12110f] text-[#f1ede4]">
      <section className="relative">
        <img
          src={photo(photos.frame, 1900)}
          alt=""
          className="absolute inset-0 size-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-[#1c1812]/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12110f] to-transparent" />
        <div className={`relative flex min-h-[calc(100svh-3.5rem)] flex-col ${wrap}`}>
          <header className="flex items-center justify-between py-7">
            <p className="border-l-4 border-[#c9a45c] pl-3 text-lg font-semibold leading-tight">
              Msingi
              <span className="block text-sm font-normal text-[#f1ede4]/75">Engineers</span>
            </p>
            <DesignNav
              className="gap-10"
              linkClassName="hover:text-[#c9a45c]"
              panelClassName="bg-[#2a251d] text-[#f1ede4]"
            />
          </header>
          <div className="flex flex-1 flex-col justify-center py-16">
            <h1 className="text-6xl font-medium leading-[0.98] tracking-[-0.045em] sm:text-7xl lg:text-[7.5rem]">
              Structure first.
              <br />
              <em className="font-light text-[#c9a45c]">Beauty follows.</em>
            </h1>
            <p className="mt-9 max-w-lg text-lg leading-8 text-[#f1ede4]/85">
              Black cotton soil, coastal salt or a steep Nairobi plot: we work out how a building
              stands before anyone decides how it looks.
            </p>
            <a
              href="#contact"
              className="mt-10 inline-flex items-center gap-3 self-start bg-[#c9a45c] px-7 py-4 font-semibold text-[#12110f] hover:bg-[#dcbc7c]"
            >
              Start a project
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <ul className="flex flex-wrap gap-x-10 gap-y-2 border-t border-[#f1ede4]/20 py-7 text-[#f1ede4]/80">
            {["Nairobi", "Kisumu", "Nakuru", "Mombasa"].map((town) => (
              <li key={town}>{town}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="services" className={`scroll-mt-14 py-28 ${wrap}`}>
        <h2 className="max-w-2xl text-4xl font-medium leading-tight tracking-[-0.03em] sm:text-5xl">
          Six disciplines under one roof
        </h2>
        <ul className="mt-14 border-t border-[#f1ede4]/20">
          {services.map((service) => (
            <li
              key={service.slug}
              className="grid gap-2 border-b border-[#f1ede4]/20 py-7 md:grid-cols-2 md:gap-10"
            >
              <h3 className="text-2xl font-medium sm:text-3xl">{service.title}</h3>
              <p className="max-w-md text-lg leading-7 text-[#f1ede4]/75">
                {service.shortDescription}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="projects" className={`scroll-mt-14 pb-28 ${wrap}`}>
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-12">
          {work.slice(0, 4).map((project, index) => (
            <article
              key={project.slug}
              className={index === 0 || index === 3 ? "md:col-span-7" : "md:col-span-5"}
            >
              <img
                src={photo(project.photo, 1100)}
                alt=""
                loading="lazy"
                className="h-72 w-full object-cover sm:h-[420px]"
              />
              <h3 className="mt-5 text-2xl font-medium">{project.title}</h3>
              <p className="mt-1 text-[#c9a45c]">
                {project.category}, {project.county}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="scroll-mt-14 bg-[#c9a45c] py-24 text-[#12110f]">
        <div className={`grid gap-12 lg:grid-cols-2 ${wrap}`}>
          <h2 className="text-5xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
            Bring us the <em className="font-light">difficult</em> one.
          </h2>
          <SampleForm
            fieldClassName="border-b-2 border-[#12110f] bg-white/25"
            buttonClassName="bg-[#12110f] text-[#f1ede4] hover:bg-[#332d22]"
            buttonLabel="Start a project"
          />
        </div>
      </section>
    </div>
  );
}
