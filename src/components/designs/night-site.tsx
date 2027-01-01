import { CalendarCheck, HardHat, Wallet } from "lucide-react";

import { services } from "@/lib/msingi-data";
import { DesignNav, font, photo, photos, SampleForm, work } from "./shared";

const promises = [
  { icon: HardHat, title: "Safety planned in", text: "Every task starts with a site briefing" },
  { icon: CalendarCheck, title: "Dates you can plan on", text: "A programme shared every week" },
  { icon: Wallet, title: "Costs kept visible", text: "Changes priced before work starts" },
];

const wrap = "mx-auto max-w-[1240px] px-6 lg:px-10";

export function NightSite() {
  return (
    <div style={font("Plus Jakarta Sans")} className="bg-[#0b1a33] text-white">
      <section className="relative">
        <img
          src={photo(photos.skyline, 1900)}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1a33] via-[#0b1a33]/85 to-[#0b1a33]/35" />
        <div className={`relative flex min-h-[calc(100svh-3.5rem)] flex-col ${wrap}`}>
          <header className="flex items-center justify-between py-6">
            <p className="text-xl font-bold">
              msingi<span className="text-[#ff9a3d]">.</span>
            </p>
            <DesignNav
              className="gap-9 text-sm font-medium"
              linkClassName="hover:text-[#ff9a3d]"
              panelClassName="bg-[#15294d] text-white"
            />
          </header>
          <div className="flex flex-1 flex-col justify-center py-14">
            <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
              Kenya is being built. <span className="text-[#ff9a3d]">We keep it standing.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/85">
              From Upper Hill offices to county roads, planned by Kenyan engineers and delivered by
              crews who stay until handover.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-lg bg-[#ff9a3d] px-7 py-4 font-semibold text-[#0b1a33] hover:bg-[#ffb064]"
              >
                See our work
              </a>
              <a
                href="#contact"
                className="rounded-lg border border-white/50 px-7 py-4 font-semibold hover:bg-white/10"
              >
                Talk to an engineer
              </a>
            </div>
          </div>
          <ul className="grid gap-3 pb-10 md:grid-cols-3">
            {promises.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="flex gap-4 rounded-xl border border-white/15 bg-[#0b1a33]/75 p-5"
              >
                <Icon className="size-6 shrink-0 text-[#ff9a3d]" aria-hidden="true" />
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="mt-1 text-sm text-white/75">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="services" className={`scroll-mt-14 py-24 ${wrap}`}>
        <h2 className="text-4xl font-bold tracking-[-0.03em]">What we take on</h2>
        <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.slug} className="border-t-2 border-[#ff9a3d] pt-5">
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 leading-7 text-white/75">{service.shortDescription}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="scroll-mt-14 bg-white py-24 text-[#0b1a33]">
        <div className={wrap}>
          <h2 className="text-4xl font-bold tracking-[-0.03em]">From drawings to handover</h2>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {work.slice(0, 5).map((project, index) => (
              <article
                key={project.slug}
                className={`relative min-h-80 overflow-hidden rounded-xl ${index === 0 ? "lg:col-span-2" : ""}`}
              >
                <img
                  src={photo(project.photo, index === 0 ? 1300 : 800)}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a33] via-[#0b1a33]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className="mt-1 text-white/85">{project.place}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className={`grid scroll-mt-14 gap-12 py-24 lg:grid-cols-2 ${wrap}`}>
        <div>
          <h2 className="text-4xl font-bold tracking-[-0.03em]">Tell us what you are planning</h2>
          <p className="mt-5 max-w-md text-lg leading-8 text-white/80">
            Share the site, the stage you are at and when you hope to start. An engineer will call
            you back.{" "}
          </p>
          <img
            src={photo(photos.engineer, 900)}
            alt=""
            loading="lazy"
            className="mt-8 h-72 w-full rounded-xl object-cover object-[50%_30%]"
          />
        </div>
        <SampleForm
          fieldClassName="rounded-lg border border-white/35 bg-white/5"
          buttonClassName="rounded-lg bg-[#ff9a3d] text-[#0b1a33] hover:bg-[#ffb064]"
        />
      </section>
    </div>
  );
}
