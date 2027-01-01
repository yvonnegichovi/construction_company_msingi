import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Msingi Construction & Engineering | Building with Purpose" },
      { name: "description", content: "Msingi Construction & Engineering delivers dependable building, civil engineering and project management solutions across Kenya." },
      { property: "og:title", content: "Msingi Construction & Engineering" },
      { property: "og:description", content: "Building with Purpose. Engineering the Future." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-white text-[#202A32]">
      <header className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-6 py-6 lg:px-14">
        <a href="#home" className="flex items-center gap-3" aria-label="Msingi Construction home">
          <span className="grid size-11 place-items-center bg-[#142B3B] text-lg font-bold tracking-widest text-white">M</span>
          <span>
            <span className="block text-sm font-bold tracking-[0.15em] text-[#142B3B]">MSINGI</span>
            <span className="block text-[10px] tracking-[0.16em] text-[#69747C]">CONSTRUCTION & ENGINEERING</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-[#354451] lg:flex" aria-label="Main navigation">
          <a className="transition-colors hover:text-[#D58A35]" href="#about">About</a>
          <a className="transition-colors hover:text-[#D58A35]" href="#services">Services</a>
          <a className="transition-colors hover:text-[#D58A35]" href="#projects">Projects</a>
          <a className="transition-colors hover:text-[#D58A35]" href="#contact">Contact</a>
        </nav>
        <a className="hidden bg-[#D58A35] px-5 py-3 text-sm font-semibold text-[#142B3B] transition-colors hover:bg-[#e2a04f] sm:inline-flex" href="#contact">Discuss a project <span aria-hidden="true">↗</span></a>
      </header>

      <section id="home" className="relative mx-4 min-h-[620px] overflow-hidden bg-[#142B3B] md:mx-8 lg:mx-14 lg:min-h-[690px]">
        <img src="/msingi-hero.jpg" alt="Modern architectural building in a landscaped city setting" className="absolute inset-0 size-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#102332]/95 via-[#142B3B]/65 to-[#142B3B]/10" />
        <div className="relative flex min-h-[620px] max-w-3xl flex-col justify-center px-7 py-16 text-white sm:px-12 lg:min-h-[690px] lg:px-20">
          <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#f0b462]"><span className="h-px w-9 bg-[#D58A35]" />Building with purpose. Engineering the future.</p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-7xl">Engineering excellence.<br /><span className="text-[#f0b462]">Building tomorrow.</span></h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">From considered building projects to complex infrastructure, explore a construction partner shaped around quality, safety and lasting value.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="inline-flex items-center gap-3 bg-[#D58A35] px-6 py-4 text-sm font-semibold text-[#142B3B] transition-colors hover:bg-[#e2a04f]" href="#projects">Explore our projects <span aria-hidden="true">↗</span></a>
            <a className="inline-flex items-center border border-white/55 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10" href="#contact">Discuss your project</a>
          </div>
          <div className="mt-12 flex items-center gap-3 text-xs text-white/75"><span className="size-2 rounded-full bg-[#D58A35]" />A fictional portfolio demonstration · All details are illustrative</div>
        </div>
        <div className="absolute bottom-7 right-8 hidden items-center gap-4 text-[10px] uppercase tracking-[0.22em] text-white/80 md:flex"><span className="h-px w-10 bg-white/70" />Kenya · Built around purpose</div>
      </section>

      <section id="about" className="mx-auto grid max-w-[1440px] gap-10 px-6 py-20 md:px-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24 lg:px-20 lg:py-28">
        <div><p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#bd7424]">Our foundation</p><h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#142B3B] sm:text-5xl">Building more than structures.</h2></div>
        <div><p className="text-lg leading-8 text-[#4d5b64]">We believe enduring places begin with good questions, disciplined engineering and people who care about the details. This fictional company profile presents a thoughtful approach to building across Kenya.</p><div className="mt-9 grid gap-6 border-t border-[#e5e8e8] pt-7 sm:grid-cols-3">{[["01", "Technical expertise"], ["02", "Quality-led delivery"], ["03", "Professional management"]].map(([number, label]) => <div key={number}><span className="text-xs font-semibold text-[#bd7424]">{number}</span><p className="mt-3 text-sm font-semibold text-[#142B3B]">{label}</p></div>)}</div></div>
      </section>

      <section id="services" className="bg-[#F6F7F6] px-6 py-20 md:px-12 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-[1280px]"><div className="flex flex-wrap items-end justify-between gap-6"><div><p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#bd7424]">What we do</p><h2 className="text-4xl font-semibold tracking-[-0.04em] text-[#142B3B] sm:text-5xl">Built on expertise.</h2></div><p className="max-w-md text-sm leading-6 text-[#69747C]">Coordinated construction, engineering and project support—considered from the first conversation.</p></div>
          <div className="mt-11 grid gap-px bg-[#dfe3e2] sm:grid-cols-2 lg:grid-cols-3">{[["01", "Building construction", "Residential, commercial and institutional building delivery."], ["02", "Civil engineering", "Site infrastructure, drainage and considered external works."], ["03", "Structural engineering", "Practical technical coordination focused on buildability."], ["04", "Renovation & finishing", "Thoughtful upgrades, remodelling and finishing work."], ["05", "Design & consultancy", "Early project advice that connects intent with delivery."], ["06", "Project management", "Clear coordination, reporting and milestones to handover."]].map(([num, title, copy]) => <article key={num} className="bg-white p-7 sm:p-8"><span className="text-xs font-semibold tracking-wider text-[#bd7424]">{num}</span><h3 className="mt-6 text-xl font-semibold text-[#142B3B]">{title}</h3><p className="mt-3 text-sm leading-6 text-[#69747C]">{copy}</p></article>)}</div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 lg:px-20 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6"><div><p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#bd7424]">Selected portfolio</p><h2 className="text-4xl font-semibold tracking-[-0.04em] text-[#142B3B] sm:text-5xl">Places, made with purpose.</h2></div><span className="text-xs uppercase tracking-[0.15em] text-[#69747C]">Illustrative projects · Kenya</span></div>
        <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{[["Mwangaza Commercial Centre", "Commercial · Nairobi", "photo-1486406146926-c627a92ad1ab"], ["Greenfields Residential", "Residential · Kiambu", "photo-1600607687939-ce8a6c25118c"], ["Eastern Bypass Drainage Works", "Infrastructure · Machakos", "photo-1541888946425-d81bb19240f5"]].map(([title, detail, photoId]) => <article key={title} className="group"><div className="overflow-hidden bg-[#e8e9e7]"><img loading="lazy" src={`https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=900&q=80`} alt={`${title}, a fictional project concept`} className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" /></div><p className="mt-5 text-xs uppercase tracking-[0.14em] text-[#bd7424]">{detail}</p><h3 className="mt-2 text-xl font-semibold text-[#142B3B]">{title}</h3></article>)}</div>
      </section>

      <section id="contact" className="bg-[#142B3B] px-6 py-16 text-white md:px-12 lg:px-20"><div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-8"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#f0b462]">Start a conversation</p><h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Have a project in mind?</h2><p className="mt-3 max-w-xl text-sm leading-6 text-white/70">The contact details and company information shown here are fictional placeholders.</p></div><a className="inline-flex items-center gap-3 bg-[#D58A35] px-6 py-4 text-sm font-semibold text-[#142B3B] transition-colors hover:bg-[#e2a04f]" href="mailto:hello@msingi.example">Request a conversation <span aria-hidden="true">↗</span></a></div></section>
      <footer className="flex flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-[#69747C] md:px-12 lg:px-20"><span>© 2027 Msingi Construction & Engineering Ltd · Fictional demonstration</span><span>Building with Purpose. Engineering the Future.</span></footer>
    </main>
  );
}
