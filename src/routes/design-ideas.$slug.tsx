import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";

import { designPages } from "@/components/designs";
import { designEnquiryLink, designFontsHref, designIdeas } from "@/lib/design-ideas";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/design-ideas/$slug")({
  loader: ({ params }) => {
    const design = designIdeas.find((item) => item.slug === params.slug);
    if (!design) throw notFound();
    return design;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const head = pageHead({
      title: `${loaderData.name} design idea`,
      description: loaderData.description,
      path: `/design-ideas/${loaderData.slug}`,
    });
    return {
      ...head,
      links: [...head.links, { rel: "stylesheet", href: designFontsHref(loaderData) }],
    };
  },
  component: DesignIdeaPage,
});

const stepClass = "grid size-10 place-items-center hover:bg-white/15";

function DesignIdeaPage() {
  const design = Route.useLoaderData();
  const index = designIdeas.findIndex((item) => item.slug === design.slug);
  const at = (offset: number) =>
    designIdeas[(index + offset + designIdeas.length) % designIdeas.length] ?? design;
  const previous = at(-1);
  const next = at(1);
  const DesignPage = designPages[design.slug];

  return (
    <>
      <div className="sticky top-0 z-50 flex h-14 items-center justify-between gap-2 bg-[#111] px-2 text-sm text-white sm:px-4">
        <Link
          to="/design-ideas"
          aria-label="All design ideas"
          className="flex h-10 items-center gap-2 px-2 hover:bg-white/15"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span className="hidden md:inline">All design ideas</span>
        </Link>
        <div className="flex items-center gap-1">
          <Link
            to="/design-ideas/$slug"
            params={{ slug: previous.slug }}
            aria-label={`Previous design: ${previous.name}`}
            className={stepClass}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </Link>
          <p className="text-center font-semibold sm:min-w-44">
            {design.name}{" "}
            <span className="hidden font-normal text-white/70 sm:inline">
              {index + 1} of {designIdeas.length}
            </span>
          </p>
          <Link
            to="/design-ideas/$slug"
            params={{ slug: next.slug }}
            aria-label={`Next design: ${next.name}`}
            className={stepClass}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </Link>
        </div>
        <a
          href={designEnquiryLink(design)}
          target="_blank"
          rel="noreferrer"
          aria-label={`Ask Yvonne for the ${design.name} design on WhatsApp`}
          className="bg-[#0b6b3a] px-3 py-2.5 font-semibold hover:bg-[#095a31] sm:px-4"
        >
          <span className="sm:hidden">I like this</span>
          <span className="hidden sm:inline">I like this design</span>
        </a>
      </div>
      {DesignPage && <DesignPage key={design.slug} />}
      <p className="bg-[#111] px-6 py-5 text-center text-sm leading-6 text-white/75">
        Design idea by Yvonne Gichovi. Msingi is a fictional company, and its projects and figures
        are samples.
      </p>
    </>
  );
}
