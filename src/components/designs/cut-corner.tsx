import { Calendar, MapPin } from "lucide-react";
import { useState } from "react";

import { projectCategories, services } from "@/lib/msingi-data";
import { DesignNav, font, photo, photos, SampleForm, work } from "./shared";

const wrap = "mx-auto max-w-[1240px] px-6 lg:px-10";
const heading = font("Barlow Condensed");
const cut = {
  clipPath:
    "polygon(3.5rem 0, 100% 0, 100% calc(100% - 3.5rem), calc(100% - 3.5rem) 100%, 0 100%, 0 3.5rem)",
};
const cutSmall = {
  clipPath:
    "polygon(2rem 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%, 0 2rem)",
};

export function CutCorner() {
  const [category, setCategory] = useState<string>(projectCategories[0]);
  const shown = work.filter(
    (project) => category === projectCategories[0] || project.category === category,
  );

  return (
    <div style={font("Barlow")} className="bg-white text-[#23211d]">
      <header className={`flex items-center justify-between py-6 ${wrap}`}>
        <p style={heading} className="flex items-center gap-3 text-2xl font-semibold">
          <span
            className="size-7 bg-[#c2540a]"
            style={{ clipPath: "polygon(40% 0, 100% 0, 100% 60%, 60% 100%, 0 100%, 0 40%)" }}
          />
          Msingi
        </p>
        <DesignNav
          className="gap-2"
          linkClassName="rounded-md px-4 py-2 font-medium hover:bg-[#f4f1ec]"
          panelClassName="bg-[#f4f1ec] text-[#23211d]"
        />
      </header>

      <section className={`grid gap-4 pb-20 lg:grid-cols-[1.1fr_1fr] ${wrap}`}>
        <div className="flex flex-col justify-center bg-[#f4f1ec] px-7 py-16 sm:px-12 lg:min-h-[620px]">
          <h1 style={heading} className="text-6xl font-semibold leading-[0.98] sm:text-7xl">
            Good ground. <span className="block text-[#8a7a66]">Good walls.</span>{" "}
            <span className="block text-[#8a7a66]">Good neighbours.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8">
            Karibu. We build homes, offices and public places from Mombasa to Kisumu, and we leave
            every street tidier than we found it.
          </p>
          <a
            href="#projects"
            className="mt-9 self-start rounded-xl bg-[#c2540a] px-8 py-4 text-lg font-semibold text-white hover:bg-[#a34607]"
          >
            Look through our projects
          </a>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img
            src={photo(photos.crew, 1200)}
            alt=""
            style={cut}
            className="col-span-2 h-72 w-full object-cover lg:h-full"
          />
          <img
            src={photo(photos.apartments, 700)}
            alt=""
            style={cutSmall}
            className="h-52 w-full object-cover lg:h-64"
          />
          <img
            src={photo(photos.roofers, 700)}
            alt=""
            style={cutSmall}
            className="h-52 w-full object-cover lg:h-64"
          />
        </div>
      </section>

      <section id="projects" className={`scroll-mt-14 py-12 ${wrap}`}>
        <h2 style={heading} className="max-w-xl text-5xl font-semibold leading-none">
          Find a project like yours
        </h2>
        <div className="mt-8 flex flex-wrap gap-2">
          {projectCategories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={item === category}
              onClick={() => setCategory(item)}
              className={`rounded-lg px-4 py-2.5 font-medium ${item === category ? "bg-[#c2540a] text-white" : "bg-[#f4f1ec] hover:bg-[#e8e2d8]"}`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((project) => (
            <article key={project.slug}>
              <img
                src={photo(project.photo, 800)}
                alt=""
                loading="lazy"
                style={cut}
                className="aspect-[3/2] w-full object-cover"
              />
              <h3 style={heading} className="mt-5 text-2xl font-semibold">
                {project.title}
              </h3>
              <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[#5e574c]">
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-4" aria-hidden="true" />
                  {project.place}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="size-4" aria-hidden="true" />
                  {project.completionDate}
                </span>
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="services"
        className={`grid scroll-mt-14 gap-10 py-20 lg:grid-cols-[1fr_1.6fr] ${wrap}`}
      >
        <h2 style={heading} className="text-5xl font-semibold leading-none">
          One team, from first sketch to keys
        </h2>
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {services.map((service) => (
            <li key={service.slug}>
              <h3 style={heading} className="text-2xl font-semibold text-[#a34607]">
                {service.title}
              </h3>
              <p className="mt-1.5 leading-7">{service.shortDescription}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="scroll-mt-14 bg-[#f4f1ec] py-20">
        <div className={`grid items-center gap-10 lg:grid-cols-2 ${wrap}`}>
          <img
            src={photo(photos.meeting, 1000)}
            alt=""
            loading="lazy"
            style={cut}
            className="h-80 w-full object-cover lg:h-[520px]"
          />
          <div>
            <h2 style={heading} className="mb-7 text-5xl font-semibold leading-none">
              Start with a conversation
            </h2>
            <SampleForm
              fieldClassName="rounded-lg border border-[#8a7a66] bg-white"
              buttonClassName="rounded-xl bg-[#c2540a] text-white hover:bg-[#a34607]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
