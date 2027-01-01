import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { PageIntro } from "@/components/site/page-intro";
import { counties, services } from "@/lib/msingi-data";
import { pageHead, site, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { service?: string } => {
    const service = services.find((item) => item.slug === search["service"]);
    return service ? { service: service.slug } : {};
  },
  head: () =>
    pageHead({
      title: "Request a quote",
      description:
        "Try the quote request form on this demonstration construction website, or ask about a website for your own company.",
      path: "/contact",
    }),
  component: ContactPage,
});

const fieldClass =
  "mt-2 w-full border border-[#8b989e] bg-white px-3 py-3 text-base font-normal text-[#142B3B]";
const labelClass = "block text-sm font-semibold text-[#142B3B]";

function ContactPage() {
  const { service } = Route.useSearch();
  const [link, setLink] = useState<string>();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const lines = [
      "Quote request from the Msingi demo website",
      "",
      `Name: ${field("name")}`,
      field("company") && `Company: ${field("company")}`,
      `Service: ${field("service")}`,
      `County: ${field("county")}`,
      "",
      field("details"),
    ].filter((line, index) => line || index === 1 || index === 6);
    const nextLink = whatsappLink(lines.join("\n"));
    setLink(nextLink);
    window.open(nextLink, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <PageIntro
        title="Request a quote"
        description="Tell us about the project. The form prepares a WhatsApp message for you to check and send."
      />
      <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-12 md:px-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20 lg:py-16 xl:px-0">
        <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
          <label className={labelClass}>
            Your name
            <input name="name" required maxLength={80} autoComplete="name" className={fieldClass} />
          </label>
          <label className={labelClass}>
            Company (optional)
            <input
              name="company"
              maxLength={100}
              autoComplete="organization"
              className={fieldClass}
            />
          </label>
          <label className={labelClass}>
            Service
            <select
              key={service}
              name="service"
              required
              defaultValue={services.find((item) => item.slug === service)?.title ?? ""}
              className={fieldClass}
            >
              <option value="" disabled>
                Choose a service
              </option>
              {services.map((item) => (
                <option key={item.slug}>{item.title}</option>
              ))}
            </select>
          </label>
          <label className={labelClass}>
            County
            <select name="county" required defaultValue="" className={fieldClass}>
              <option value="" disabled>
                Choose a county
              </option>
              {counties.slice(1).map((county) => (
                <option key={county}>{county}</option>
              ))}
              <option>Another county</option>
            </select>
          </label>
          <label className={`${labelClass} sm:col-span-2`}>
            Project details
            <textarea
              name="details"
              required
              rows={6}
              maxLength={1000}
              placeholder="What are you building, and when would you like to start?"
              className={fieldClass}
            />
          </label>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="bg-[#D58A35] px-6 py-4 text-sm font-semibold text-[#142B3B] transition-colors hover:bg-[#e2a04f]"
            >
              Continue in WhatsApp
            </button>
            <p className="mt-4 text-sm leading-6 text-[#5b6870]">
              This is a demonstration. Your message goes to {site.creator.name}, who built the site.
              This website doesn't store your details.
            </p>
            <div role="status">
              {link && (
                <p className="mt-4 border-l-4 border-[#0b6b3a] bg-[#eef7f1] px-5 py-4 text-[#142B3B]">
                  Your message is ready. If WhatsApp didn't open,{" "}
                  <a
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold underline underline-offset-4"
                  >
                    open it here
                  </a>
                  .
                </p>
              )}
            </div>
          </div>
        </form>
        <aside className="self-start border-t-4 border-[#D58A35] bg-[#F6F7F6] p-7">
          <h2 className="text-xl font-semibold text-[#142B3B]">Looking for a website?</h2>
          <p className="mt-3 leading-7 text-[#4d5b64]">
            Msingi is a concept by {site.creator.name}. Get in touch to discuss a site for your own
            construction company.
          </p>
          <dl className="mt-6 space-y-4">
            <div>
              <dt className="text-sm text-[#5b6870]">Phone and WhatsApp</dt>
              <dd>
                <a
                  href={`tel:+${site.creator.whatsapp}`}
                  className="font-semibold text-[#142B3B] underline underline-offset-4"
                >
                  {site.creator.whatsappDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-[#5b6870]">Portfolio</dt>
              <dd>
                <a
                  href={site.creator.url}
                  className="font-semibold text-[#142B3B] underline underline-offset-4"
                >
                  yvonnegichovi.com
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </>
  );
}
