import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { PageIntro } from "@/components/site/page-intro";
import { services } from "@/lib/msingi-data";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((item) => item.slug === params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead({
          title: loaderData.title,
          description: loaderData.shortDescription,
          path: `/services/${loaderData.slug}`,
          image: loaderData.image,
        })
      : {},
  component: ServicePage,
});

function ServicePage() {
  const service = Route.useLoaderData();

  return (
    <>
      <PageIntro title={service.title} description={service.description} />
      <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-12 lg:py-20 xl:px-0">
        <div className="grid gap-12 lg:grid-cols-2">
          <img
            src={service.image}
            alt=""
            width={1100}
            height={825}
            className="aspect-[4/3] w-full bg-[#e8e9e7] object-cover"
          />
          <div className="grid content-start gap-10 sm:grid-cols-2">
            <ItemList title="What it covers" items={service.scope} />
            <ItemList title="What you receive" items={service.deliverables} />
          </div>
        </div>
        <section className="mt-16 max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#142B3B]">
            Common questions
          </h2>
          <div className="mt-5 divide-y divide-[#d5dbdc] border-y border-[#d5dbdc]">
            {service.faqs.map((faq) => (
              <details key={faq.question} className="py-5">
                <summary className="cursor-pointer font-semibold text-[#142B3B]">
                  {faq.question}
                </summary>
                <p className="mt-3 leading-7 text-[#4d5b64]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            to="/contact"
            search={{ service: service.slug }}
            className="bg-[#D58A35] px-6 py-4 text-sm font-semibold text-[#142B3B] hover:bg-[#e2a04f]"
          >
            Request a quote
          </Link>
          <Link
            to="/services"
            className="border border-[#142B3B] px-6 py-4 text-sm font-semibold text-[#142B3B]"
          >
            All services
          </Link>
        </div>
      </div>
    </>
  );
}

function ItemList({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="text-lg font-semibold text-[#142B3B]">{title}</h2>
      <ul className="mt-4 space-y-3 leading-7 text-[#4d5b64]">
        {items.map((item) => (
          <li key={item} className="border-t border-[#e0e4e5] pt-3">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
