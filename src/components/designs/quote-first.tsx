import { Check } from "lucide-react";

import { services } from "@/lib/msingi-data";
import { DesignNav, font, photo, photos, SampleForm, work } from "./shared";

const wrap = "mx-auto max-w-[1200px] px-6 lg:px-10";
const heading = font("Bitter", "serif");

const steps = [
  { title: "You send the details", text: "Three fields. Photos and drawings can follow later." },
  { title: "We visit the site", text: "An engineer looks at access, ground and services." },
  { title: "You get a fixed quote", text: "Every item is listed, so you can compare it fairly." },
];

export function QuoteFirst() {
  return (
    <div style={font("Work Sans")} className="bg-[#fffdf7] text-[#1b2b22]">
      <header className={`flex items-center justify-between py-5 ${wrap}`}>
        <p style={heading} className="text-2xl font-bold text-[#1d5138]">
          Msingi Builders
        </p>
        <DesignNav
          className="gap-8 font-medium"
          linkClassName="hover:text-[#1d5138] hover:underline hover:underline-offset-4"
          panelClassName="bg-[#e7efe6] text-[#1b2b22]"
        />
      </header>

      <section className="relative bg-[#1d5138]">
        <img
          src={photo(photos.apartments, 1900)}
          alt=""
          className="absolute inset-0 size-full object-cover opacity-25"
        />
        <div
          className={`relative grid items-center gap-12 py-16 lg:min-h-[680px] lg:grid-cols-[1.2fr_1fr] ${wrap}`}
        >
          <div className="text-white">
            <h1
              style={heading}
              className="text-5xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-6xl"
            >
              Know the price before you break ground
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8">
              New homes, extensions and rentals, quoted line by line in shillings by the people who
              will do the work.
            </p>
            <ul className="mt-8 grid gap-3 text-lg">
              {[
                "Site visit before every quote",
                "County approvals and NCA paperwork handled",
                "Weekly photos on WhatsApp if you live abroad",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check className="size-5 shrink-0 text-[#ffc94d]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div id="contact" className="scroll-mt-20 rounded-2xl bg-white p-7 shadow-2xl sm:p-9">
            <h2 style={heading} className="mb-6 text-2xl font-bold">
              Get your quote
            </h2>
            <SampleForm
              fieldClassName="rounded-lg border border-[#86958b] bg-[#fffdf7]"
              buttonClassName="rounded-lg bg-[#ffc94d] text-[#1b2b22] hover:bg-[#ffd877]"
              buttonLabel="Get my quote"
            />
          </div>
        </div>
      </section>

      <section className={`py-20 ${wrap}`}>
        <h2 style={heading} className="text-4xl font-bold">
          What happens next
        </h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span
                style={heading}
                className="grid size-12 place-items-center rounded-full bg-[#ffc94d] text-xl font-bold"
              >
                {index + 1}
              </span>
              <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 leading-7">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="services" className="scroll-mt-14 bg-[#e7efe6] py-20">
        <div className={`grid items-center gap-12 lg:grid-cols-2 ${wrap}`}>
          <img
            src={photo(photos.electrician, 1000)}
            alt=""
            loading="lazy"
            className="h-80 w-full rounded-2xl object-cover lg:h-[520px]"
          />
          <div>
            <h2 style={heading} className="text-4xl font-bold">
              What we can quote for
            </h2>
            <ul className="mt-7 divide-y divide-[#1d5138]/25">
              {services.map((service) => (
                <li key={service.slug} className="py-4">
                  <h3 className="text-lg font-semibold">{service.title}</h3>
                  <p className="mt-1 leading-7">{service.shortDescription}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="projects" className={`scroll-mt-14 py-20 ${wrap}`}>
        <h2 style={heading} className="text-4xl font-bold">
          Homes we have quoted
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {work
            .filter((project) => project.category === "Residential")
            .map((project) => (
              <article key={project.slug}>
                <img
                  src={photo(project.photo, 1000)}
                  alt=""
                  loading="lazy"
                  className="h-80 w-full rounded-2xl object-cover"
                />
                <h3 className="mt-5 text-xl font-semibold">{project.title}</h3>
                <p className="mt-1">{project.place}</p>
              </article>
            ))}
        </div>
        <a
          href="#contact"
          className="mt-12 inline-block rounded-lg bg-[#1d5138] px-8 py-4 font-semibold text-white hover:bg-[#2a6c4c]"
        >
          Get a quote for yours
        </a>
      </section>
    </div>
  );
}
