import { Mail, MapPin, Phone } from "lucide-react";

import { services } from "@/lib/msingi-data";
import { DesignNav, font, photo, photos, SampleForm, work } from "./shared";

const wrap = "mx-auto max-w-[1240px] px-6 lg:px-10";

const questions = [
  {
    question: "Do you take on small jobs?",
    answer: "Yes. Single rooms, roofs and boundary walls are all welcome.",
  },
  {
    question: "Who buys the materials?",
    answer: "Either of us can. If we buy them, every receipt goes in your project file.",
  },
  {
    question: "I live abroad. Can you build for me?",
    answer:
      "Yes. You get photos and a video call every week, and a relative can sign off each stage.",
  },
  {
    question: "How do payments work?",
    answer:
      "By M-Pesa or bank, in stages. Each stage is tied to finished work that you have seen and accepted.",
  },
];

export function SiteBoard() {
  return (
    <div style={font("Figtree")} className="bg-white text-[#1a1a1a]">
      <div className="bg-[#1a1a1a] text-sm text-white">
        <ul className={`flex flex-wrap gap-x-7 gap-y-1 py-3 ${wrap}`}>
          <li className="flex items-center gap-2">
            <Phone className="size-4 text-[#ffd21f]" aria-hidden="true" />
            Your phone number
          </li>
          <li className="flex items-center gap-2">
            <Mail className="size-4 text-[#ffd21f]" aria-hidden="true" />
            Your email address
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="size-4 text-[#ffd21f]" aria-hidden="true" />
            Your office, town
          </li>
        </ul>
      </div>
      <header className="bg-[#ffd21f]">
        <div className={`flex items-center justify-between py-4 ${wrap}`}>
          <p className="text-3xl font-bold tracking-[-0.04em]">Msingi</p>
          <DesignNav
            className="gap-8 font-semibold"
            linkClassName="hover:underline hover:decoration-2 hover:underline-offset-4"
            panelClassName="bg-[#1a1a1a] text-white"
          />
        </div>
      </header>

      <section className="relative">
        <img
          src={photo(photos.roofers, 1900)}
          alt=""
          className="h-[380px] w-full object-cover sm:h-[620px]"
        />
        <div className={`relative -mt-24 sm:-mt-80 ${wrap}`}>
          <div className="max-w-lg bg-[#ffd21f] p-7 sm:p-12">
            <h1 className="text-5xl font-bold leading-none tracking-[-0.04em] sm:text-7xl">
              Fundis you can find again
            </h1>
            <p className="mt-5 max-w-md text-lg leading-7">
              Repairs, extensions and new builds by a local team with a real office and a number
              that gets answered.
            </p>
            <a
              href="#contact"
              className="mt-7 inline-block bg-[#1a1a1a] px-7 py-4 font-semibold text-white hover:bg-[#3b3b3b]"
            >
              Book a site visit
            </a>
          </div>
        </div>
      </section>

      <section id="services" className={`scroll-mt-14 py-20 ${wrap}`}>
        <h2 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">What needs doing?</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.slug} className="bg-[#f3f3f1] p-7">
              <h3 className="text-2xl font-bold tracking-[-0.02em]">{service.title}</h3>
              <p className="mt-3 leading-7">{service.shortDescription}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className={`scroll-mt-14 pb-20 ${wrap}`}>
        <h2 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">Jobs we are proud of</h2>
        <div className="mt-10 grid gap-4 lg:grid-cols-5">
          {work.slice(1, 5).map((project, index) => (
            <article
              key={project.slug}
              className={`relative flex min-h-[420px] items-end p-4 ${index === 0 || index === 3 ? "lg:col-span-3" : "lg:col-span-2"}`}
            >
              <img
                src={photo(project.photo, 1100)}
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover"
              />
              <div className="relative w-full bg-white p-5">
                <h3 className="text-xl font-bold tracking-[-0.02em]">{project.title}</h3>
                <p className="mt-1">{project.place}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#1a1a1a] py-20 text-white">
        <div className={`grid gap-10 lg:grid-cols-[1fr_1.5fr] ${wrap}`}>
          <h2 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
            Questions people ask us
          </h2>
          <div className="divide-y divide-white/25 border-y border-white/25">
            {questions.map((item, index) => (
              <details key={item.question} open={index === 0} className="group">
                <summary className="flex cursor-pointer list-none justify-between gap-6 py-5 text-xl font-semibold [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="text-2xl leading-none text-[#ffd21f] group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-xl pb-6 text-lg leading-8 text-white/80">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-14 bg-[#ffd21f] py-20">
        <div className={`grid gap-12 lg:grid-cols-2 ${wrap}`}>
          <h2 className="text-5xl font-bold leading-none tracking-[-0.04em] sm:text-6xl">
            We will come and have a look
          </h2>
          <SampleForm
            fieldClassName="border-2 border-[#1a1a1a] bg-white"
            buttonClassName="bg-[#1a1a1a] text-white hover:bg-[#3b3b3b]"
            buttonLabel="Book a site visit"
          />
        </div>
      </section>
    </div>
  );
}
