import { createFileRoute, Link } from "@tanstack/react-router";

import { PageIntro } from "@/components/site/page-intro";
import { designIdeas } from "@/lib/design-ideas";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/design-ideas/")({
  head: () =>
    pageHead({
      title: "Website design ideas",
      description:
        "Nine website designs for construction and engineering companies, by Yvonne Gichovi. Open each one and pick a favourite.",
      path: "/design-ideas",
    }),
  component: DesignIdeasPage,
});

function DesignIdeasPage() {
  return (
    <>
      <PageIntro
        title="Website design ideas"
        description="Nine ways your company's website could look. Open one to see the full page, then tell Yvonne which you like. Colours, photos and wording all change to suit you."
      />
      <section className="mx-auto grid max-w-[1280px] gap-x-6 gap-y-12 px-6 py-12 sm:grid-cols-2 md:px-12 lg:grid-cols-3 lg:py-16 xl:px-0">
        {designIdeas.map((design, index) => (
          <article key={design.slug} className="group relative">
            <div className="overflow-hidden border border-[#d5dbdc] bg-[#e8e9e7]">
              <img
                src={`/designs/${design.slug}.webp`}
                alt={`Preview of the ${design.name} design`}
                width={880}
                height={660}
                loading={index < 3 ? "eager" : "lazy"}
                className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
            </div>
            <h2 className="mt-5 text-xl font-semibold text-[#142B3B]">
              <Link
                to="/design-ideas/$slug"
                params={{ slug: design.slug }}
                className="after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4"
              >
                {design.name}
              </Link>
            </h2>
            <p className="mt-2 leading-7 text-[#4d5b64]">{design.description}</p>
            <p className="mt-2 text-sm text-[#9a5a14]">Suits: {design.suits}</p>
          </article>
        ))}
      </section>
    </>
  );
}
