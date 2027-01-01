import { createFileRoute, Link } from "@tanstack/react-router";

import { ProjectCard } from "@/components/site/project-card";
import { projects, services } from "@/lib/msingi-data";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Building with Purpose",
      description:
        "A demonstration website for a Kenyan construction and engineering company, with services, sample projects and quote requests.",
      path: "/",
    }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative mx-4 overflow-hidden bg-[#142B3B] md:mx-8 lg:mx-14">
        <img
          src="/msingi-hero-1600.webp"
          srcSet="/msingi-hero-800.webp 800w, /msingi-hero-1600.webp 1600w"
          sizes="100vw"
          alt=""
          width={1600}
          height={900}
          className="absolute inset-0 size-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#102332]/95 via-[#142B3B]/70 to-[#142B3B]/10" />
        <div className="relative flex min-h-[560px] max-w-3xl flex-col justify-center px-7 py-16 text-white sm:px-12 lg:min-h-[650px] lg:px-20">
          <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
            Engineering excellence.
            <br />
            <span className="text-[#f0b462]">Building tomorrow.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-white/90 sm:text-lg sm:leading-8">
            Homes, offices, schools and roads for Kenyan families, businesses and counties, built
            with care for quality, safety and lasting value.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="bg-[#D58A35] px-6 py-4 text-sm font-semibold text-[#142B3B] transition-colors hover:bg-[#e2a04f]"
            >
              Explore our projects
            </Link>
            <Link
              to="/contact"
              className="border border-white/60 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Request a quote
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-8 px-6 py-20 md:px-12 lg:grid-cols-2 lg:gap-24 lg:px-20 lg:py-28">
        <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#142B3B] sm:text-5xl">
          Msingi means foundation
        </h2>
        <div>
          <p className="text-lg leading-8 text-[#4d5b64]">
            Every good home, shop or school in Kenya starts the same way: with a strong msingi,
            honest engineering and people who care about the details.
          </p>
          <Link
            to="/about"
            className="mt-6 inline-block font-semibold text-[#9a5a14] underline underline-offset-4"
          >
            How we work
          </Link>
        </div>
        <img
          src="https://images.unsplash.com/photo-1773844389459-110d2b5e18e2?auto=format&fit=crop&w=1500&q=80"
          alt="Two smiling women in hard hats and work overalls"
          width={1500}
          height={700}
          loading="lazy"
          className="h-80 w-full bg-[#e8e9e7] object-cover object-[50%_35%] lg:col-span-2 lg:h-[520px]"
        />
      </section>

      <section className="bg-[#F6F7F6] px-6 py-20 md:px-12 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-[1280px]">
          <SectionHeading title="What we do" to="/services" link="All services" />
          <div className="mt-10 grid gap-px bg-[#dfe3e2] sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.slug} className="group relative bg-white p-7 sm:p-8">
                <h3 className="text-xl font-semibold text-[#142B3B]">
                  <Link
                    to="/services/$slug"
                    params={{ slug: service.slug }}
                    className="after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4"
                  >
                    {service.title}
                  </Link>
                </h3>
                <p className="mt-3 leading-7 text-[#4d5b64]">{service.shortDescription}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 lg:px-20 lg:py-24">
        <SectionHeading title="Places, made with purpose" to="/projects" link="All projects" />
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </>
  );
}

interface SectionHeadingProps {
  title: string;
  to: "/services" | "/projects";
  link: string;
}

function SectionHeading({ title, to, link }: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-5">
      <h2 className="text-4xl font-semibold tracking-[-0.04em] text-[#142B3B] sm:text-5xl">
        {title}
      </h2>
      <Link to={to} className="font-semibold text-[#9a5a14] underline underline-offset-4">
        {link}
      </Link>
    </div>
  );
}
