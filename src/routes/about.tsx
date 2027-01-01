import { createFileRoute, Link } from "@tanstack/react-router";

import { PageIntro } from "@/components/site/page-intro";
import { team } from "@/lib/msingi-data";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "About",
      description:
        "How a construction and engineering company could present its approach, people and credentials online. A demonstration profile.",
      path: "/about",
    }),
  component: AboutPage,
});

const principles = [
  [
    "Technical expertise",
    "Engineering questions are raised early, while changes are still easy to make.",
  ],
  [
    "Quality-led delivery",
    "Work is checked at agreed points, with clear records through to handover.",
  ],
  [
    "Professional management",
    "Clients know what is happening on site, what comes next and who is responsible.",
  ],
] as const;

const credentials = [
  "Company registration",
  "NCA registration and category",
  "Engineers' professional registration",
  "Tax compliance certificate",
  "Insurance cover",
  "Health and safety policy",
] as const;

function AboutPage() {
  return (
    <>
      <PageIntro
        title="Building more than structures"
        description="Msingi is Swahili for foundation. We build for Kenyan families, businesses and counties, starting with good questions and disciplined engineering."
      />
      <section className="mx-auto max-w-[1280px] px-6 py-16 md:px-12 lg:py-20 xl:px-0">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#142B3B]">How we work</h2>
        <dl className="mt-8 grid gap-8 md:grid-cols-3">
          {principles.map(([title, copy]) => (
            <div key={title} className="border-t-2 border-[#D58A35] pt-5">
              <dt className="text-lg font-semibold text-[#142B3B]">{title}</dt>
              <dd className="mt-2 leading-7 text-[#4d5b64]">{copy}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="mx-auto max-w-[1280px] px-6 pb-16 md:px-12 lg:pb-20 xl:px-0">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#142B3B]">Our team</h2>
        <p className="mt-3 text-[#5b6870]">
          These are fictional profiles with stock photos. Your site would introduce your own people.
        </p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((person) => (
            <article key={person.name}>
              <img
                src={person.image}
                alt=""
                width={520}
                height={520}
                loading="lazy"
                className="aspect-square w-full bg-[#e8e9e7] object-cover"
              />
              <h3 className="mt-4 text-lg font-semibold text-[#142B3B]">{person.name}</h3>
              <p className="text-sm text-[#9a5a14]">{person.role}</p>
              <p className="mt-2 leading-7 text-[#4d5b64]">{person.bio}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-[#F6F7F6] px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-[1280px] gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#142B3B]">
              Credentials
            </h2>
            <p className="mt-4 max-w-lg leading-7 text-[#4d5b64]">
              Msingi is fictional, so it holds no registrations. On a real company's website, this
              section would show current documents that clients can check.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex bg-[#142B3B] px-6 py-4 text-sm font-semibold text-white hover:bg-[#21435a]"
            >
              Request a quote
            </Link>
          </div>
          <ul className="divide-y divide-[#d5dbdc] border-y border-[#d5dbdc]">
            {credentials.map((item) => (
              <li key={item} className="flex justify-between gap-4 py-4 text-[#142B3B]">
                {item}
                <span className="shrink-0 text-sm text-[#5b6870]">Yours here</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
