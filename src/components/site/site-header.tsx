import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { site } from "@/lib/site";

const navigation = [
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-4"
      >
        Skip to content
      </a>
      <div className="bg-[#142B3B] px-6 py-2.5 text-center text-xs leading-5 text-white/85">
        Demonstration website. Msingi is a fictional company.{" "}
        <a
          href={site.creator.url}
          className="font-semibold text-[#f0b462] underline underline-offset-2"
        >
          Built by {site.creator.name}
        </a>
      </div>
      <header className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-6 py-5 lg:px-14">
        <Link
          to="/"
          className="flex items-center gap-3"
          aria-label="Msingi Construction & Engineering home"
        >
          <span className="grid size-11 place-items-center bg-[#142B3B] text-lg font-bold text-white">
            M
          </span>
          <span>
            <span className="block text-sm font-bold tracking-[0.15em] text-[#142B3B]">MSINGI</span>
            <span className="block text-[10px] tracking-[0.12em] text-[#5b6870]">
              CONSTRUCTION & ENGINEERING
            </span>
          </span>
        </Link>
        <nav
          className="hidden items-center gap-8 text-sm font-medium text-[#354451] lg:flex"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="border-b-2 border-transparent py-1 transition-colors hover:text-[#9a5a14]"
              activeProps={{ className: "border-[#D58A35] text-[#142B3B]" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/contact"
          className="hidden bg-[#D58A35] px-5 py-3 text-sm font-semibold text-[#142B3B] transition-colors hover:bg-[#e2a04f] lg:inline-flex"
        >
          Request a quote
        </Link>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="grid size-11 place-items-center border border-[#cfd6d8] text-[#142B3B] lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="size-5" aria-hidden="true" />
          </SheetTrigger>
          <SheetContent className="flex flex-col pt-14">
            <SheetTitle className="text-[#142B3B]">Menu</SheetTitle>
            <SheetDescription className="sr-only">Pages on this website</SheetDescription>
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="border-b border-[#e5e8e8] py-4 text-lg font-medium text-[#142B3B]"
                  activeProps={{ className: "text-[#9a5a14]" }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 bg-[#D58A35] px-5 py-4 text-center text-sm font-semibold text-[#142B3B]"
            >
              Request a quote
            </Link>
          </SheetContent>
        </Sheet>
      </header>
    </>
  );
}
