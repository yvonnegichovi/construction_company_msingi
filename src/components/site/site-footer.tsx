import { Link } from "@tanstack/react-router";

import { site, websiteEnquiryLink } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer>
      <section className="bg-[#D58A35] px-6 py-12 text-[#142B3B] md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
              Want a website like this for your company?
            </h2>
            <p className="mt-3 leading-7">
              This concept was designed and built by {site.creator.name}. Your own site would show
              your real projects, services and credentials.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={websiteEnquiryLink}
              target="_blank"
              rel="noreferrer"
              className="bg-[#142B3B] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#21435a]"
            >
              Chat on WhatsApp
            </a>
            <Link
              to="/design-ideas"
              className="border border-[#142B3B] px-6 py-4 text-sm font-semibold transition-colors hover:bg-[#142B3B]/10"
            >
              See design ideas
            </Link>
            <a
              href={site.creator.url}
              className="border border-[#142B3B] px-6 py-4 text-sm font-semibold transition-colors hover:bg-[#142B3B]/10"
            >
              See Yvonne's portfolio
            </a>
          </div>
        </div>
      </section>
      <div className="bg-[#142B3B] px-6 pb-24 pt-10 text-sm text-white/75 md:px-12 md:pb-10 lg:px-20">
        <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-6">
          <p className="max-w-md leading-6">
            © 2027 {site.name}. A fictional company. Its projects, people and details are
            illustrative.
          </p>
          <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Footer navigation">
            <Link to="/about" className="hover:text-white">
              About
            </Link>
            <Link to="/services" className="hover:text-white">
              Services
            </Link>
            <Link to="/projects" className="hover:text-white">
              Projects
            </Link>
            <Link to="/contact" className="hover:text-white">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppButton() {
  return (
    <a
      href={websiteEnquiryLink}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat with ${site.creator.name} on WhatsApp`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#0b6b3a] px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#095a31]"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.500.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300v-.5l-.8-1.800c-.2-.500-.4-.4-.6-.4h-.5c-.2 0-.500.1-.7.3-.2.3-.9.9-.9 2.200s.9 2.500 1.100 2.700c.1.2 1.800 2.800 4.500 3.900 1.600.7 2.300.7 3.100.6.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.5-.3Z" />
      </svg>
      WhatsApp
    </a>
  );
}
