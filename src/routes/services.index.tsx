import { createFileRoute, Link } from "@tanstack/react-router";

import { PageIntro } from "@/components/site/page-intro";
import { services } from "@/lib/msingi-data";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/services/")({
  head: () =>
    pageHead({
      title: "Services",
      description:
        "Building construction, civil and structural engineering, renovation, consultancy and project management. A demonstration website.",
      path: "/services",
    }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageIntro
        title="Construction and engineering services"
        description="Support from the first site visit to final handover. Choose a service to see what it covers."
      />
      <section className="mx-auto grid max-w-[1280px] gap-x-6 gap-y-12 px-6 py-16 sm:grid-cols-2 md:px-12 lg:grid-cols-3 lg:py-20 xl:px-0">
        {services.map((service) => (
          <article key={service.slug} className="group relative">
            <img
              src={service.image}
              alt=""
              width={1100}
              height={733}
              loading="lazy"
              className="aspect-[3/2] w-full bg-[#e8e9e7] object-cover"
            />
            <h2 className="mt-5 text-xl font-semibold text-[#142B3B]">
              <Link
                to="/services/$slug"
                params={{ slug: service.slug }}
                className="after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4"
              >
                {service.title}
              </Link>
            </h2>
            <p className="mt-2 leading-7 text-[#4d5b64]">{service.shortDescription}</p>
          </article>
        ))}
      </section>
    </>
  );
}
